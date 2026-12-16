"""Korean Hangul with context-aware Revised Romanization (RR) above each syllable.

Selected by ``--hangul-rr`` (no mapping CSV): RR is regular phonology, so the
readings are generated from rules instead of a dictionary.

Why a separate path
-------------------
A Hangul syllable's RR reading depends on its neighbours (한국어 → han · gu ·
geo; 독립 → dong · nip). Almost every rule depends only on the final consonant
of one syllable and the initial of the next, so ~100 pair rules (+4 that also
look at the next vowel) cover RR's sound changes.

The CJK pipeline bakes each reading into its own composite glyph. For Hangul
that means one glyph per syllable x reachable initial variant x reachable final
variant: 56,280 glyphs plus the 11,172 outlines, over the 65,535 maxp cap
(liaison alone lets a ㅇ-initial syllable take 15 different initials). This
path therefore draws the label as a separate zero-advance glyph after each
syllable. IVS / DIY manual corrections don't apply to it.

GSUB pipeline (all under ccmp, like the rest of Wing Font)
  1. decompose  uniXXXX → uniXXXX + I<i> V<v> [F<f>]   (invisible markers)
  2. boundary   chain-context rules rewrite the F / I markers at each
                final+initial boundary; only pieces that actually change are
                substituted, so every Fo.* / Io.* marker records a sound change
  3. label      ligatures I V [F] → one label glyph, drawn centred above the
                preceding syllable. 3-piece ligatures live in their own lookup
                that runs first: in one big lookup, overflow splitting can let
                a 2-piece match win.

``color=True`` adds an opt-in COLR/CPAL layer that draws exactly the letters
rewritten by a sound change in an accent colour (off by default).

Limits: rules that depend on word boundaries or the lexicon (ㄴ-insertion in
compounds: 학여울 hangnyeoul; lexical exceptions: 신문로 sinmunno; RR's
personal-name exception) can't be seen by a font.
"""
import string

from fontTools.colorLib.builder import buildCOLR, buildCPAL
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent
from fontTools.varLib import instancer

# ---------------------------------------------------------------------------
# Revised Romanization (2000 standard) as syllable pieces + boundary rules.

SBASE, NV, NF = 0xAC00, 21, 28
SEND = 0xD7A3

INITIALS = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"
INI_RR = ["g", "kk", "n", "d", "tt", "r", "m", "b", "pp", "s", "ss", "",
          "j", "jj", "ch", "k", "t", "p", "h"]

VOWELS = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"
VOW_RR = ["a", "ae", "ya", "yae", "eo", "e", "yeo", "ye", "o", "wa", "wae",
          "oe", "yo", "u", "wo", "we", "wi", "yu", "eu", "ui", "i"]
V_I = VOWELS.index("ㅣ")
# Palatalization triggers: ㅣ, and ㅕ (from contracted 이어: 붙여 → buchyeo).
PALATAL_VOWELS = (V_I, VOWELS.index("ㅕ"))

FINALS = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ",
          "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ",
          "ㅋ", "ㅌ", "ㅍ", "ㅎ"]

# Coda sound before a consonant or at the end of a word.
CODA = {"": "", "ㄱ": "k", "ㄲ": "k", "ㄳ": "k", "ㄴ": "n", "ㄵ": "n",
        "ㄶ": "n", "ㄷ": "t", "ㄹ": "l", "ㄺ": "k", "ㄻ": "m", "ㄼ": "l",
        "ㄽ": "l", "ㄾ": "l", "ㄿ": "p", "ㅀ": "l", "ㅁ": "m", "ㅂ": "p",
        "ㅄ": "p", "ㅅ": "t", "ㅆ": "t", "ㅇ": "ng", "ㅈ": "t", "ㅊ": "t",
        "ㅋ": "k", "ㅌ": "t", "ㅍ": "p", "ㅎ": "t"}
FIN_RR = [CODA[f] for f in FINALS]

# Before a vowel (next initial ㅇ) the consonant moves to the next syllable:
# (what stays in the coda, what becomes the next onset).
LIAISON = {"ㄱ": ("", "g"), "ㄲ": ("", "kk"), "ㄳ": ("k", "s"),
           "ㄴ": ("", "n"), "ㄵ": ("n", "j"), "ㄶ": ("", "n"),
           "ㄷ": ("", "d"), "ㄹ": ("", "r"), "ㄺ": ("l", "g"),
           "ㄻ": ("l", "m"), "ㄼ": ("l", "b"), "ㄽ": ("l", "s"),
           "ㄾ": ("l", "t"), "ㄿ": ("l", "p"), "ㅀ": ("", "r"),
           "ㅁ": ("", "m"), "ㅂ": ("", "b"), "ㅄ": ("p", "s"),
           "ㅅ": ("", "s"), "ㅆ": ("", "ss"), "ㅇ": ("ng", ""),
           "ㅈ": ("", "j"), "ㅊ": ("", "ch"), "ㅋ": ("", "k"),
           "ㅌ": ("", "t"), "ㅍ": ("", "p"), "ㅎ": ("", "")}

NASAL = {"k": "ng", "t": "n", "p": "m"}
H_FINALS = {"ㅎ", "ㄶ", "ㅀ"}
ASPIRATE = {"ㄱ": "k", "ㄷ": "t", "ㅈ": "ch"}

# Default accent colour for --hangul-rr-color (sRGB 0-255).
CHANGE_COLOR = (0xE8, 0x59, 0x0C)


def decompose(ch):
    """(initial, vowel, final) indices of a precomposed Hangul syllable."""
    s = ord(ch) - SBASE
    return s // (NV * NF), (s // NF) % NV, s % NF


def pair(fin, ini, next_vowel):
    """RR of one syllable boundary.

    fin: final jamo ('' for none), ini: next initial jamo, next_vowel: index
    of the next syllable's vowel (palatalization looks at it).
    Returns (final_rr, initial_rr)."""
    i_rr = INI_RR[INITIALS.index(ini)]
    if fin == "":
        return "", i_rr
    coda = CODA[fin]

    # Palatalization: ㄷ/ㅌ/ㄾ + 이/여 → j / ch (해돋이, 같이, 붙여);
    # ㄷ + 히/혀 → ch (굳히다, 닫혀).
    if next_vowel in PALATAL_VOWELS:
        if ini == "ㅇ" and fin in ("ㄷ", "ㅌ", "ㄾ"):
            return ("l" if fin == "ㄾ" else ""), ("j" if fin == "ㄷ" else "ch")
        if ini == "ㅎ" and fin == "ㄷ":
            return "", "ch"

    if ini == "ㅇ":
        return LIAISON[fin]

    # ㅈ/ㄵ + ㅎ → ch (맞히다 machida, 앉히다 anchida). RR's "keep the h"
    # exception covers only ㄱ/ㄷ/ㅂ before ㅎ in nouns, handled below by
    # leaving those unchanged (묵호 Mukho, 집현전 Jiphyeonjeon). Verbs with
    # ㄱ/ㄷ/ㅂ + ㅎ (잡혀, RR japyeo) are a known limit: a font can't tell
    # nouns from verbs, and the noun form is the more common case.
    if ini == "ㅎ" and fin in ("ㅈ", "ㄵ"):
        return ("n" if fin == "ㄵ" else ""), "ch"

    # ㅎ-final aspiration: 좋고 joko, 놓다 nota, 않는 anneun.
    if fin in H_FINALS:
        keep = {"ㅎ": "", "ㄶ": "n", "ㅀ": "l"}[fin]
        if ini in ASPIRATE:
            return keep, ASPIRATE[ini]
        if ini == "ㅅ":
            return keep, "s"
        if ini == "ㄴ":
            return (keep or "n"), ("l" if keep == "l" else "n")

    # ㄹ after a consonant: 신라 silla, 독립 dongnip, 종로 jongno.
    if ini == "ㄹ":
        if coda in ("l", "n"):
            return "l", "l"
        if coda in NASAL:
            return NASAL[coda], "n"
        return coda, "n"

    # Nasalization: 국물 gungmul, 합니다 hamnida; 설날 seollal.
    if ini in ("ㄴ", "ㅁ"):
        if coda == "l" and ini == "ㄴ":
            return "l", "l"
        if coda in NASAL:
            return NASAL[coda], i_rr

    return coda, i_rr


def romanize_syllables(text):
    """Reference romanizer: [(label, changed_initial_len, changed_final_len)]
    for each syllable of a run of Hangul. Used by the tests; the font applies
    exactly these rules through GSUB."""
    syl = [decompose(c) for c in text]
    inis = [INI_RR[i] for i, _, _ in syl]
    fins = [FIN_RR[f] for *_, f in syl]
    for k in range(len(syl) - 1):
        ni, nv, _ = syl[k + 1]
        fins[k], inis[k + 1] = pair(FINALS[syl[k][2]], INITIALS[ni], nv)
    out = []
    for k, (i, v, f) in enumerate(syl):
        head = len(inis[k]) if inis[k] != INI_RR[i] else 0
        tail = len(fins[k]) if fins[k] != FIN_RR[f] else 0
        out.append((inis[k] + VOW_RR[v] + fins[k], head, tail))
    return out


def boundary_rules():
    """[(f, i, fo, io, palatal)] for every boundary RR rewrites. fo / io is
    the new romanization of the final / next initial, or None when that piece
    keeps its default. Palatalization rules come first (more specific)."""
    rules, pal_rules = [], []
    for f in range(1, NF):
        for i in range(len(INITIALS)):
            dflt = (FIN_RR[f], INI_RR[i])
            base = pair(FINALS[f], INITIALS[i], None)
            if base != dflt:
                rules.append((f, i, *_changed(base, dflt), False))
            pal = pair(FINALS[f], INITIALS[i], V_I)
            if pal != base:
                pal_rules.append((f, i, *_changed(pal, dflt), True))
    return pal_rules + rules


def _changed(out, dflt):
    return (out[0] if out[0] != dflt[0] else None,
            out[1] if out[1] != dflt[1] else None)


def _tag(s):
    return s if s else "none"


# ---------------------------------------------------------------------------
# Font building.

def _load_instanced(path, axis_location):
    """Load a font; instance a variable font at axis_location (default: wght
    clamped to >= 400, other axes at their defaults — same policy as main())."""
    font = TTFont(path)
    if "fvar" in font:
        loc = dict(axis_location or {})
        for axis in font["fvar"].axes:
            if axis.axisTag not in loc:
                loc[axis.axisTag] = (min(max(400.0, axis.minValue), axis.maxValue)
                                     if axis.axisTag == "wght" else axis.defaultValue)
        font = instancer.instantiateVariableFont(font, loc)
    return font


def build_hangul_rr_font(base_font_file, anno_font_file, base_scale=0.80,
                         anno_scale=0.40, upper_y_offset_ratio=None,
                         base_axis_location=None, anno_axis_location=None,
                         color=False, gap=0.04):
    """Build the output TTFont. Returns (output_font, anno_font, stats).

    base_scale: Hangul size relative to the base font's own.
    anno_scale: label letter size as a fraction of the output em.
    upper_y_offset_ratio: label baseline as a fraction of the em; None places
        it just clear of the tallest scaled syllable (descenders included).
    """
    base = _load_instanced(base_font_file, base_axis_location)
    anno = _load_instanced(anno_font_file, anno_axis_location)
    if "glyf" not in base:
        raise SystemExit("[hangul-rr] the base font must be TrueType (glyf)")

    # Keep the Hangul syllables plus the punctuation and compatibility jamo
    # Korean text uses (“ ” … · 「」 ㅋㅋ ㅠㅠ; these get no label); drop the
    # base's own layout tables (precomposed syllables need none, and feaLib
    # below writes a fresh GSUB).
    opts = Options()
    opts.layout_features = []
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    opts.hinting = False
    opts.drop_tables += ["GSUB", "GPOS", "GDEF", "BASE", "vhea", "vmtx",
                         "COLR", "CPAL", "gasp"]
    sub = Subsetter(opts)
    sub.populate(unicodes=list(range(0x20, 0x7F)) + list(range(0xA0, 0x100))
                 + list(range(0x2010, 0x2040))    # dashes, quotes, …, ‰, ※
                 + list(range(0x3000, 0x3040))    # CJK punctuation 「」『』〈〉《》
                 + list(range(0x3131, 0x318F))    # compatibility jamo ㄱ…ㅣ
                 + list(range(0xFF01, 0xFF5F))    # fullwidth forms
                 + list(range(SBASE, SEND + 1)))
    sub.subset(base)

    font = base
    upem = font["head"].unitsPerEm
    glyf, hmtx = font["glyf"], font["hmtx"]
    cmap = font.getBestCmap()
    syllables = sorted(cp for cp in cmap if SBASE <= cp <= SEND)
    if not syllables:
        raise SystemExit("[hangul-rr] the base font has no Hangul syllables")
    order = list(font.getGlyphOrder())

    # 1. Scale each syllable outline in place, centred in its own advance.
    hangul_top = 0
    for cp in syllables:
        gn = cmap[cp]
        g = glyf[gn]
        adv = hmtx[gn][0]
        if g.isComposite():
            pen = DecomposingRecordingPen(font.getGlyphSet())
            font.getGlyphSet()[gn].draw(pen)
            tt = TTGlyphPen(None)
            pen.replay(tt)
            g = tt.glyph()
        if g.numberOfContours > 0:
            g.coordinates.scale((base_scale, base_scale))
            g.coordinates.translate(((adv - adv * base_scale) / 2, 0))
            g.recalcBounds(glyf)
            hangul_top = max(hangul_top, g.yMax)
        glyf.glyphs[gn] = g
        hmtx.metrics[gn] = (adv, getattr(g, "xMin", 0))

    # 2. Label letters a-z from the annotation font, scaled to the output em.
    a_upem = anno["head"].unitsPerEm
    a_cmap = anno.getBestCmap()
    a_gs = anno.getGlyphSet()
    k = upem / a_upem
    letter, letter_adv, letter_ymin = {}, {}, {}
    for c in string.ascii_lowercase:
        if ord(c) not in a_cmap:
            raise SystemExit(f"[hangul-rr] annotation font lacks {c!r}")
        src = a_cmap[ord(c)]
        pen = TTGlyphPen(None)
        a_gs[src].draw(TransformPen(pen, (k, 0, 0, k, 0, 0)))
        g = pen.glyph()
        name = f"hrr.{c}"
        glyf.glyphs[name] = g
        g.recalcBounds(glyf)
        letter[c], letter_adv[c] = name, round(a_gs[src].width * k)
        letter_ymin[c] = getattr(g, "yMin", 0)
        hmtx.metrics[name] = (letter_adv[c], getattr(g, "xMin", 0))
        order.append(name)

    s = anno_scale  # letters were copied in output units, so this is em-relative
    if upper_y_offset_ratio is None:
        desc = min(letter_ymin[c] for c in "gjpy")
        label_base = round(hangul_top + gap * upem - desc * s)
    else:
        label_base = round(upper_y_offset_ratio * upem)

    def add_empty(name):
        g = Glyph(); g.numberOfContours = 0
        glyf.glyphs[name] = g; hmtx.metrics[name] = (0, 0); order.append(name)
        return name

    colr_layers = {}

    def label_part(name, text, keep, cell):
        natural = sum(letter_adv[c] for c in text) * s
        sx = s * min(1.0, cell * 0.98 / natural)   # condense long labels
        x = -cell / 2 - natural / s * sx / 2       # centred over the syllable
        g = Glyph(); g.numberOfContours = -1; g.components = []
        for idx, ch in enumerate(text):
            if idx in keep:
                comp = GlyphComponent()
                comp.glyphName, comp.x, comp.y, comp.flags = letter[ch], round(x), label_base, 0x4
                comp.transform = [[sx, 0], [0, s]]
                g.components.append(comp)
            x += letter_adv[ch] * sx
        glyf.glyphs[name] = g; hmtx.metrics[name] = (0, 0); order.append(name)

    cell = max(hmtx[cmap[cp]][0] for cp in syllables)
    labels = {}

    def add_label(text, head=0, tail=0):
        if not color:
            head = tail = 0
        name = f"hrr.L.{text}" + (f".{head}_{tail}" if head or tail else "")
        if name not in labels:
            every = set(range(len(text)))
            label_part(name, text, every, cell)
            if head or tail:
                hi = set(range(head)) | set(range(len(text) - tail, len(text)))
                label_part(name + ".fg", text, every - hi, cell)
                label_part(name + ".hi", text, hi, cell)
                colr_layers[name] = [(name + ".fg", 0xFFFF), (name + ".hi", 0)]
            labels[name] = text
        return name

    # 3. Markers and rules.
    I = [add_empty(f"hrr.I{i}") for i in range(len(INITIALS))]
    V = [add_empty(f"hrr.V{v}") for v in range(len(VOWELS))]
    F = [None] + [add_empty(f"hrr.F{f}") for f in range(1, NF)]
    # Only what this font's syllables can reach (a subset base, e.g. the test
    # fixture, then gets a proportionally small GSUB; a full base gets all).
    parts = [decompose(chr(cp)) for cp in syllables]
    has_i = {i for i, _, _ in parts}
    has_v = sorted({v for _, v, _ in parts})
    has_f = {f for _, _, f in parts if f}
    rules = [r for r in boundary_rules() if r[0] in has_f and r[1] in has_i]
    fouts = sorted({r[2] for r in rules if r[2] is not None})
    iouts = sorted({r[3] for r in rules if r[3] is not None})
    istr = {I[i]: (s_, False) for i, s_ in enumerate(INI_RR) if i in has_i}
    fstr = {F[f]: (s_, False) for f, s_ in enumerate(FIN_RR) if f in has_f}
    for s_ in fouts:
        fstr[add_empty(f"hrr.Fo.{_tag(s_)}")] = (s_, True)
    for s_ in iouts:
        istr[add_empty(f"hrr.Io.{_tag(s_)}")] = (s_, True)

    ligs2, ligs3 = [], []
    for ig, (i_s, i_chg) in istr.items():
        for v in has_v:
            v_s = VOW_RR[v]
            head = len(i_s) if i_chg else 0
            ligs2.append(f"  sub {ig} {V[v]} by {add_label(i_s + v_s, head)};")
            for fg, (f_s, f_chg) in fstr.items():
                tail = len(f_s) if f_chg else 0
                ligs3.append(f"  sub {ig} {V[v]} {fg} by "
                             f"{add_label(i_s + v_s + f_s, head, tail)};")

    font.setGlyphOrder(order)
    glyf.glyphOrder = order

    syl_names = [cmap[cp] for cp in syllables]
    decomp = []
    for cp in syllables:
        i, v, f = decompose(chr(cp))
        n = cmap[cp]
        decomp.append(f"  sub {n} by {n} {I[i]} {V[v]}{' ' + F[f] if f else ''};")

    all_f, all_i = " ".join(F[1:]), " ".join(I)
    fea = ["languagesystem DFLT dflt;", "languagesystem hang dflt;",
           "languagesystem latn dflt;",
           "@HRR_SYL = [" + " ".join(syl_names) + "];",
           "lookup hrr_decompose {", *decomp, "} hrr_decompose;"]
    fea += [f"lookup hrr_toF_{_tag(x)} {{ sub [{all_f}] by hrr.Fo.{_tag(x)}; }} hrr_toF_{_tag(x)};"
            for x in fouts]
    fea += [f"lookup hrr_toI_{_tag(x)} {{ sub [{all_i}] by hrr.Io.{_tag(x)}; }} hrr_toI_{_tag(x)};"
            for x in iouts]
    pal_vowels = "[" + " ".join(V[v] for v in PALATAL_VOWELS) + "]"
    fea.append("lookup hrr_boundary {")
    for f, i, fo, io, pal in rules:
        a = f"{F[f]}'" + (f" lookup hrr_toF_{_tag(fo)}" if fo is not None else "")
        b = f"{I[i]}'" + (f" lookup hrr_toI_{_tag(io)}" if io is not None else "")
        fea.append(f"  sub {a} @HRR_SYL' {b}{' ' + pal_vowels if pal else ''};")
    fea += ["} hrr_boundary;",
            "lookup hrr_label3 {", *ligs3, "} hrr_label3;",
            "lookup hrr_label2 {", *ligs2, "} hrr_label2;",
            "feature ccmp { lookup hrr_decompose; lookup hrr_boundary; "
            "lookup hrr_label3; lookup hrr_label2; } ccmp;"]
    addOpenTypeFeaturesFromString(font, "\n".join(fea))

    for gn in order:
        g = glyf[gn]
        if g.isComposite() or g.numberOfContours == 0:
            g.recalcBounds(glyf)
            hmtx.metrics[gn] = (hmtx.metrics[gn][0], g.xMin if g.numberOfContours else 0)

    if colr_layers:
        font["COLR"] = buildCOLR(colr_layers, version=0)
        font["CPAL"] = buildCPAL([[tuple(c / 255 for c in CHANGE_COLOR) + (1.0,)]])

    # Keep glyph names (post format 2) so the label glyphs stay inspectable.
    font["post"].formatType = 2.0
    font["post"].extraNames, font["post"].mapping = [], {}

    label_top = max(getattr(glyf[n], "yMax", 0) for n in labels)
    stats = {"syllables": len(syllables), "labels": len(labels),
             "colored": len(colr_layers), "rules": len(rules),
             "ligatures": len(ligs2) + len(ligs3), "label_top": label_top,
             "hangul_top": hangul_top, "label_base": label_base}
    return font, anno, stats
