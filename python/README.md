# Wing Font Generator

Generate OpenType fonts that show **pronunciation annotations stacked above
Chinese characters** in plain text — no HTML `<ruby>` markup, no separate
text layers, no special apps. Type the character, the romanization shows up.

Live examples (Cantonese, Taiwanese, Teochew, Mandarin, Japanese, plus
word-unit Thai / Arabic / Hindi / Inuktitut) at <https://wing-font.chunlaw.io/>.

This directory is the **Python pipeline** that produces those fonts. The
sibling [`../web/`](../web/) directory hosts the React + Vite site that
exposes the same pipeline in the browser via Pyodide, so anyone can
generate their own font without installing Python.

---

## How it works in one paragraph

Each annotated glyph (e.g. `行` with `hang4` above it) is **a single
TrueType glyph** drawn by [`build_glyph.py`](wingfont/build_glyph.py): the base
character outline is scaled down and placed at the bottom, the romanization
glyphs are scaled smaller and laid out above it. Because the annotation is
inside the glyph itself, it survives copy-paste into a `<textarea>`, a Word
doc, an email — anywhere plain text goes. Polyphonic characters are
disambiguated through two layers of OpenType GSUB rules, both registered
under the `ccmp` (Glyph Composition / Decomposition) feature: chain-context
substitution picks the right reading when the character appears in a known
word (e.g. `銀行` → `行/hong4`, `行人` → `行/hang4`), and ligature
substitution lets the user manually pick a variant by typing the variant
number after the character — 1-indexed: `字1` is the default reading,
`字2` the 2nd, the full multi-digit number `字11` / `字111` for
characters with many readings, and `字0` drops the annotation (bare
character). Full-width digits (`字２`, `字０`) work the same and are
what Word needs. There is also an IME-friendly `字丅一` / `字丅二`
fallback. The lookup _types_
differ (Type 6 ChainContextSubst vs Type 4 LigatureSubst), but the feature
_tag_ is the same — `ccmp`, not `calt` or `liga`. We pick `ccmp` because
it's required-by-spec (every shaper applies it, no user toggle) and because
Apple's iWork typesetter — Pages, Keynote, Numbers — silently suppresses
`calt` and `liga` on CJK text runs. See the `chain_context_handler.py` and
`liga_handler.py` deep-dives below.

A third path lives outside GSUB entirely: `ivs_handler.py` writes a cmap
format-14 (Unicode Variation Sequences) subtable, so users on VS-capable
IMEs can pick a reading by typing `<base> + <VS17+N>` (each reading,
default included, gets a selector in the sorted order of its annotation
string; `+ VS255` is the muted variant and `+ VS256` the bare glyph). IVS is zero-width and universally supported
across shapers, but the chosen variant becomes invisible without the font
installed; we ship it as a supplement to the human-readable ligature
paths, not a replacement. See the `ivs_handler.py` deep-dive below.

A fourth, optional path — **DIY annotations** (`--diy-annotations`) —
lets the reader put *any* annotation from a user-supplied inventory over
*any* character, including readings the mapping doesn't list:
`行０ｚａａ１` → bare `行` with `zaa1` above. Each inventory entry is one
shared zero-advance mark glyph, so cost grows with the inventory, not
with inventory × characters. Design and caveats:
[`HYBRID_ANNOTATION_DESIGN.md`](HYBRID_ANNOTATION_DESIGN.md).

---

## Layout (this directory only)

```
python/
├── wingfont/                   # The pip package (`pip install ./python` → `wing-font` command)
│   ├── cli.py                  #   main() build API + run() CLI (argparse)
│   ├── fetch.py                #   `wing-font fetch` — fonts from wing-font-hub, mapping + DIY CSVs from this repo
│   ├── runner.py               #   Pyodide wrapper (called from the web app)
│   ├── build_glyph.py          #   Pen-based glyph composition (base + anno)
│   ├── chain_context_handler.py#   Builds the `ccmp` GSUB rules
│   ├── liga_handler.py         #   Builds the `ccmp` ligature-substitution rules
│   ├── word_liga_handler.py    #   Arabic/Thai word-unit GSUB (ligation w/
│   │                           #     per-script guards + variant override,
│   │                           #     GDEF lig carets)
│   ├── ivs_handler.py          #   Builds the cmap format-14 IVS supplement
│   ├── diy_handler.py          #   Parses --diy-annotations CSV into the mark inventory
│   ├── mark_input_handler.py   #   Typed full-width input → DIY mark ligatures
│   ├── mark_strip_handler.py   #   GDEF mark tagging (+ legacy strip builders)
│   ├── check_cmap_reachability.py # Sanity check: every glyph reachable
│   ├── hangul_rr_handler.py    #   --hangul-rr: Korean Revised Romanization rules + font
│   ├── csv_parser.py           #   Mapping CSV parser + WORD_SCRIPTS registry
│   └── utils.py                #   cmap lookup + GSUB feature registration helper
├── wing-font.py                # Shim: `python wing-font.py …` == `wing-font …`
├── pyproject.toml              # Package metadata (PyPI name: wing-font)
├── mappings/                   # CSVs that map char → romanization (data only; not in the wheel)
├── diy-mappings/               # `*.diy-annotation.csv` inventories for --diy-annotations
├── examples/hero/              # 8-character end-to-end example with tiny fonts
├── examples/hangul/            # --hangul-rr example (82 Hangul syllables)
├── input_fonts/                # Source TTFs (Chiron, NotoSerif, NotoSansTC, …)
│                               #   — populated by `python init_fonts.py`
├── init_fonts.py               # Fetch every source TTF the CI build needs
├── tests/                      # pytest suite + visual test rig
├── requirements.txt            # Pinned: fontTools, uharfbuzz, Brotli, unicodedata2
└── README.md
```

`wingfont/runner.py` is only invoked from the in-browser pipeline: the
web build copies the package into Pyodide and imports `wingfont.runner`
— see [`../web/scripts/sync-python.mjs`](../web/scripts/sync-python.mjs).

---

## Installation

Python 3.10+ (3.13 tested). Create a venv and install pinned dependencies:

```sh
python -m venv .venv
source .venv/bin/activate         # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

If you're modifying GSUB code you may also want `uharfbuzz` to verify
shaping locally:

```sh
pip install uharfbuzz
```

---

## Quick start

First, fetch the input TTFs into `input_fonts/`. They live in the
separate [wing-font-hub](https://github.com/chunlaw/wing-font-hub) repo
(served from `https://wing-font-hub.chunlaw.io`, override with
`WING_FONT_INPUTS_URL`) so this repo's clone stays small. Either fetch
everything the CI build needs, or just the files you want with
`wing-font fetch <name> --dest input_fonts`:

```sh
python init_fonts.py
```

Idempotent: TTFs already present at the expected size are skipped.
Re-run after pulling changes that bump the `FONT_FILES` list inside
the script.

Then generate one font from a Cantonese-LSHK mapping:

```sh
python wing-font.py \
  -i input_fonts/ChironSungHK-R.ttf \
  -a input_fonts/NotoSerif-Regular.ttf \
  -m mappings/cantonese/canto-lshk.csv \
  -o WingSerifYueJyutping \
  -opt -as 0.27
```

This writes `WingSerifYueJyutping.ttf` and `WingSerifYueJyutping.woff2`
to the working directory. Drop the WOFF2 into a page with
`@font-face { font-family: …; src: url('…') format('woff2') }` and any
Chinese text using mapped characters will render with romanization
stacked above.

### Tall annotations on low-ascent bases — `--out-ascent` (auto by default)

When the base font has a low native ascent (e.g. Xiaolai at 880u — vs.
NotoSansHK's 1160u) and the annotation cascades far above the base
character (Urdu Nastaliq's zabar/kasra stack, Thai vowel + tone marks,
Hangul jamo), the same `-as` value that's fine on NotoSansHK can push
the top of the annotation past Xiaolai's `winAscent` line. Browsers
will overflow gracefully, but apps that strictly clip at `winAscent`
(Word, Pages, Keynote, Canva) silently truncate the tallest glyphs.

By default this is handled automatically: `--out-ascent auto` (the
default) measures the tallest composed glyph's ink during the build and
raises the output font's `hhea.ascent` + `OS/2.usWinAscent` just enough
to clear it (+20u), so nothing is clipped and you don't have to guess a
value. `sTypoAscender` is left untouched, so apps that honour typo
metrics keep the base font's line spacing. The raise is widen-only — a
base font with a generous ascent (NotoSansHK) is left as-is.

You only need to touch the flag to override the automatic behaviour:

- `--out-ascent INT` pins an exact value and disables auto-fit (e.g.
  for a deliberately roomier line height). Historically `1200` was used
  for Xiaolai + Thai/Katakana/Korean and `1300` for Urdu Nastaliq;
  auto-fit now reaches a tighter value (~1050) that still clears the
  ink.
- `--out-ascent off` keeps the base font's ascent unchanged (the
  pre-auto-fit behaviour) — useful if you specifically want the base
  font's metrics and accept that the tallest glyphs may clip.

```sh
# Xiaolai + Urdu Nastaliq — auto-fit (no flag needed)
python wing-font.py \
  -i input_fonts/XiaolaiSC-Regular.ttf \
  -a input_fonts/NotoNastaliqUrdu-VariableFont_wght.ttf \
  -m mappings/cantonese/canto-urdu.csv \
  -o WingHandYueUrdu \
  -opt -as 0.22

# Same pairing, but pin an exact (roomier) ascent
python wing-font.py \
  -i input_fonts/XiaolaiSC-Regular.ttf \
  -a input_fonts/NotoNastaliqUrdu-VariableFont_wght.ttf \
  -m mappings/cantonese/canto-urdu.csv \
  -o WingHandYueUrdu \
  -opt -as 0.22 --out-ascent 1300
```

See the [`deploy-pages.yml`](../.github/workflows/deploy-pages.yml)
matrix for the canonical `-as` pairings shipped to
<https://wing-font.chunlaw.io/>. Those still pass explicit
`--out-ascent` values; they remain valid (explicit pins are honoured),
and can be dropped to let auto-fit pick the value.

The same lever is exposed in the in-browser pipeline at `/generate` →
Step 4 → Advanced → "Output ascent (font units)", so you can iterate
on a value visually before committing to a CLI invocation.

### Full CLI

| Flag | Long form | Default | Meaning |
| --- | --- | --- | --- |
| `-i` | `--base-font-file` | required | TTF whose glyphs become the bottom of each annotated glyph |
| `-a` | `--anno-font-file` | required | TTF supplying the romanization letterforms |
| `-o` | `--output-prefix` | required | Output basename; `.ttf` and `.woff2` are appended |
| `-m` | `--mapping` | required (not with `--hangul-rr`) | CSV mapping characters/words to romanizations |
| `-f` | `--family-name` | source name | Overwrites `name` table family entries |
| `-bs` | `--base-scale` | `0.75` (`0.80` with `--hangul-rr`) | How much to shrink the base character (vertical room for anno) |
| `-as` | `--anno-scale` | `0.25` (`0.40` with `--hangul-rr`) | How much to shrink the annotation glyphs, as a fraction of the output em. UPM-independent: the same value renders at the same visual size regardless of the annotation font's unitsPerEm (so e.g. NotoSerif at 2048 UPM and Huninn at 1024 no longer need different numbers). |
| `-y` | `--upper_y_offset_ratio` | `0.8` (auto with `--hangul-rr`) | Where to put the annotation (fraction of em) |
| `-v` | `--invert` | off | Legacy invert: lift the base, park the annotation at y=0. Prefer `--anno-below` for new CJK builds. For word-unit scripts it flips the annotation *above* the word |
| | `--anno-below` | off | Annotation below the baseline (descent auto-extended); base stays on the baseline. Wins over `-v` |
| | `--cell-width` | auto | Full-width advance as a multiple of the base advance. Auto widens just enough that the longest single-syllable reading keeps a 0.05 em gap; `1.0` keeps the base width |
| | `--anno-spacing` | `0.0` | Extra gap between glyphs inside an annotation, in em |
| | `--base-axis` / `--anno-axis` | — | Pin a variable-font axis, `TAG=VALUE` (e.g. `--anno-axis wdth=75`); repeatable |
| | `--diy-annotations` | off | DIY inventory CSV (`input,annotation` per line). Requires `-opt`. See [`HYBRID_ANNOTATION_DESIGN.md`](HYBRID_ANNOTATION_DESIGN.md) |
| | `--mark-x-offset` | `0.0` | DIY mark nudge in em. `0` centres in Word/print; negative (e.g. `-0.0625`) shifts toward browser centring |
| `-opt` | `--optimize` | off | Subset the output to just glyphs we actually use (drops it from ~30 MB to ~200–500 KB per font). The base font's Latin, punctuation and U+25CC are always kept |
| | `--no-woff2` | off | Write only the `.ttf`; skips the WOFF2 compression (about a minute for a CJK font) |
| | `--trigger-char` | `丅` (U+4E05) | Override-trigger character for the IME-friendly variant selection path (`<base><trigger><numeral>`). Pass an empty string to disable the trigger+numeral path while keeping the digit-suffix path (`<base><number>`, e.g. `行1` … `行11`) intact. |
| | `--out-ascent` | `auto` | Output font's clipping ascent (`hhea.ascent` + `OS/2.usWinAscent`, font units, UPM=1000). `auto` widens it just enough to fit the tallest composed glyph, so apps that strictly honour `winAscent` (Word, Pages, Keynote, Canva) don't truncate tall annotations (Urdu Nastaliq, Thai marks, Hangul jamo on low-ascent bases like Xiaolai 880u). Pass an integer to pin an exact value (disables auto-fit, e.g. `1300` for Xiaolai + Urdu), or `off` to keep the base font's ascent. `sTypoAscender` is never changed. See [above](#tall-annotations-on-low-ascent-bases----out-ascent-auto-by-default). |
| | `--hangul-rr` | off | Korean: Hangul base with context-aware Revised Romanization above each syllable, generated from rules (no `-m`). See [Korean](#korean-hangul--revised-romanization----hangul-rr) |
| | `--hangul-rr-color` | off | With `--hangul-rr`: draw the letters a sound change rewrote in an accent colour (COLR layer) |
| | `--font-version` | base version + Wing Font tag | Font's own version, `X.YYY` (e.g. `1.000`): sets nameID 5 to `Version 1.000`, `head.fontRevision` and the version part of nameID 3 |
| | `--keep-base-names` | off | Skip the name-table rewrite below; keep the base font's copyright, vendor and license records |
| | `--copyright-line` / `--vendor-id` / `--postscript-name` / `--trademark` / `--manufacturer` / `--designer` / `--vendor-url` / `--designer-url` | Wing Font values | Override one name record; see [Name table](#name-table-google-fonts-ready-by-default) |

## Name table (Google Fonts-ready by default)

Every build rewrites the provenance records so the output is ready for
Google Fonts onboarding. Upstream copyright lines and designer credits
are kept; pass `--keep-base-names` to leave all of these as the base font
set them.

| Record | Default | Override |
| --- | --- | --- |
| nameID 0 Copyright | `Copyright {year} The Wing Font Project Authors (https://github.com/chunlaw/wing-font-generator)` first, then the base and annotation fonts' notices, one sentence each on a single line | `--copyright-line TEXT` (`{year}` is filled in) |
| nameID 3 Unique ID / OS/2 `achVendID` | vendor `WING` | `--vendor-id XXXX` |
| nameID 6 PostScript name | family without spaces + `-` + style, e.g. `WingSansYueJyutping-Regular` | `--postscript-name` |
| nameID 7 Trademark | none (base font's notice removed) | `--trademark` |
| nameID 8 Manufacturer | `Wing Font` | `--manufacturer` |
| nameID 9 Designer | base designers + `; Wing Font (annotations)` | `--designer` |
| nameID 11 / 12 Vendor / designer URL | `https://wing-font.chunlaw.io` | `--vendor-url`, `--designer-url` |
| nameID 13 / 14 License | SIL OFL 1.1 text and `https://openfontlicense.org` — only when both input fonts are OFL | — |

nameID 10 (Description) gets `Annotations added via Wing Font` appended
regardless. `-opt` always keeps the base font's Latin, punctuation and
U+25CC (dotted circle) so the output covers Google Fonts' Latin Core.

---

## Testing

A local test rig lives in [`tests/`](tests/):

```sh
python tests/serve.py
```

This regenerates a tiny test font from
[`tests/test_mapping.csv`](tests/test_mapping.csv) and serves
[`tests/viewer.html`](tests/viewer.html) on
<http://127.0.0.1:8765/viewer.html>. The viewer renders four panels —
default reading, word context (chain-context under `ccmp`), digit
trigger (ligature substitution under `ccmp`), and the 丅 fallback —
each comparing the system font (left) against the generated font
(right). Visual differences prove the GSUB rules fired.

See [`tests/README.md`](tests/README.md) for the per-panel pass/fail
guide and the JSON report schema written to `tests/output/report.json`.

The automated suite (shaping checks with HarfBuzz, so `uharfbuzz` must
be installed) runs with `pytest tests/`.

---

## Adding a new mapping

The mapping format is a UTF-8 CSV:

```
單字,單注音[,權重]
詞組,注音1 注音2[ 注音3 …][,權重]
```

The third column is an optional integer weight that biases the
`csv_parser.py` sort order so common readings appear as variant 0
(default). Lines whose `len(base_chars) > MAX_base_chars` (default 7)
are skipped — long phrases would blow up the GSUB rule count without
adding much value.

Rows whose base text is **Arabic script** are auto-detected and use a
per-WORD format instead — see the next section.

---

## Word-unit base fonts (Arabic, Thai)

CJK annotation works per character: one codepoint, one glyph, one
annotation. Some scripts can't be sliced that way — Arabic letters
take contextual forms (initial/medial/final) and join cursively; Thai
builds syllables from consonants plus stacking vowel/tone marks and
writes words without spaces. For these scripts the pipeline treats
the **word** as the annotated unit: the whole word is shaped with
HarfBuzz against the base font (positional forms, lam-alef, mark
anchors — exactly what the base font would render) and drawn into ONE
composed glyph with the annotation centred BELOW it.

Below is the word-mode default (the mirror of the CJK
above-the-character default): the annotation drops under the base
font's descent so it clears even Nastaliq's deepest bowls, and the
output font's `hhea`/`OS/2` win metrics are auto-extended to cover the
annotation ink, so nothing is clipped by winDescent-honouring apps —
no `--out-ascent`-style flag needed. Pass `-v` to flip the annotation
above the word instead (placed at `-y`, ascent auto-extended the same
way if it pokes past the base font's own).

Mapping rows are auto-detected by script; the annotation is the whole
second column (spaces allowed), NOT split per letter:

```
كتاب,kitab,10
كتاب,book,1
مدرسة,madrasa
```

Build like any other font; recommended geometry keeps the base at
full size (cursive joins can't tolerate the CJK shrink-and-centre
trick) — vertical headroom is handled automatically:

```sh
python wing-font.py \
  -i input_fonts/NotoNastaliqUrdu-VariableFont_wght.ttf \
  -a input_fonts/NotoSerif-Regular.ttf \
  -m mappings/arabic/arabic-romanization.csv \
  -o WingArabicDemo \
  -opt -bs 1.0 -as 0.18
```

(Add `-v -y 1.15` for above-the-word placement.)

Thai works identically — Thai-script rows are auto-detected the same
way (`mappings/thai/thai-tcahk.csv`, or the tiny
`mappings/hero-thai.csv`; Google Sans is a suitable base):

```sh
python wing-font.py \
  -i "input_fonts/GoogleSans-VariableFont_GRAD,opsz,wght.ttf" \
  -a input_fonts/NotoSerif-Regular.ttf \
  -m mappings/hero-thai.csv \
  -o WingThaiDemo \
  -opt -bs 1.0 -as 0.18
```

Devanagari (Hindi) is supported as an **experimental** third script
(`mappings/hindi/hindi-romanization.csv`, Hind-Regular as base) — same
flags. Inuktitut syllabics (`mappings/inuktitut/inuktitut-hansard.csv`,
Noto Sans Canadian Aboriginal) is a spaced script like Arabic. It is
verified against HarfBuzz-based renderers (browsers, Android, Linux,
LibreOffice); CoreText / DirectWrite use their own Indic engines and
are unverified, see the Indic notes in
[`word_liga_handler.py`](wingfont/word_liga_handler.py).

Per-script behaviour is data, not code: `csv_parser.WORD_SCRIPTS` maps
each script tag to a `WordScript` record (detection ranges, boundary
guards on/off, variant trigger, ligature-component computation mode,
and the OpenType feature to register under). Supporting a new
word-unit script starts with one registry entry — plus a demo mapping,
a behavioural test like `tests/test_*_word.py`, and real verification:
scripts whose shapers apply substitutions per-syllable (the Indic
family, Khmer, Myanmar) need the `calt`-stage treatment Devanagari
uses, and each script needs a sensible variant-trigger choice.

How the pieces map to OpenType (details in
[`word_liga_handler.py`](wingfont/word_liga_handler.py)):

- **Reaching the glyph** — the composed glyph has no codepoint, so a
  GSUB Type 4 ligature keyed on the word's nominal letter glyphs
  substitutes it. It runs under `ccmp`, which shapers apply while the
  buffer still holds plain cmap glyphs in logical order (before
  `init`/`medi`/`fina`/`rlig`), and the lookups are **prepended** to
  the LookupList so they outrun the base font's own `ccmp`
  substitutions (Noto Nastaliq decomposes dotted letters right there).
- **Word boundaries** — *Arabic:* the ligation is nested inside a
  chain-context lookup with blocker rules, so a mapped word does NOT
  fire inside a longer unmapped word (كتاب stays plain inside كتابة)
  or after a joined prefix. *Thai:* there are no spaces between words,
  so blockers are deliberately omitted — adjacent mapped words both
  ligate (กินข้าว annotates as gin + khao), and longest-match rule
  ordering arbitrates overlaps (mapped น้ำใจ beats its mapped prefix
  น้ำ), the same trade-off the CJK chain-context already makes.
- **Shaper preprocessing** — ligature components are the glyph
  sequence the buffer REALLY contains when our (first-running) lookups
  fire. For Thai that sequence is computed by shaping each word
  against a substitution-less copy of the base font, because HarfBuzz
  rewrites Thai text before any GSUB: typed SARA AM (ำ) becomes
  NIKHAHIT + SARA AA reordered around tone marks — per-codepoint cmap
  lookups would never match น้ำ. (Arabic stays on cmap resolution: a
  GSUB-less Arabic font would trigger HarfBuzz's legacy
  presentation-forms fallback instead.)
- **Variant override** — digits don't work after Arabic (bidi splits
  the run), so a trailing *tatweel* (`ـ` U+0640, on every Arabic
  keyboard) cycles readings: `كتابـ` → variant 1, `كتابــ` → variant 2,
  … modulo the variant count. The tatweel is consumed by the ligature,
  so nothing stray renders. Thai is LTR, so it keeps the CJK-style
  digit suffix instead: `ผม1` picks variant 1, `ผม0` the default —
  with both ASCII and Thai digits (`ผม๑`) wired.
- **Cursor behaviour** — GDEF `LigCaretList` entries at letter-cluster
  boundaries let editors that honour ligature carets (CoreText,
  DirectWrite) step the cursor *through* the word glyph. Editors that
  ignore carets treat the word as one block — still consistent with
  how they treat any ligature.

Known limitations:

- *Arabic:* words written **with harakat** (vowel marks) don't match
  the nominal-letter sequence; they render normally, un-annotated.
  Add fully-vocalised spellings as separate rows if you need them.
- *Arabic:* a mapped word directly after a **non-joining prefix
  particle** (e.g. و in وكتاب) is conservatively NOT annotated — add
  the prefixed form as its own row.
- *Thai:* with no detectable word boundaries there are no guards — a
  mapped word that occurs as a substring of a longer UNMAPPED word
  will still ligate there. Mapping the longer word too fixes any
  specific case (longest match wins); this is the same compromise the
  CJK phrase rules live with.
- Words longer than `MAX_WORD_CHARS` (16) are skipped.
- `-opt` keeps the entire encoded repertoire of every word-unit
  script present (letters, marks, digits, punctuation) so unmapped
  words keep rendering correctly — these script blocks are small, so
  it costs little.

End-to-end behavioural tests (shaping with HarfBuzz against a built
font: ligation, both boundary guards, tatweel cycling, GDEF carets):

```sh
python wing-font.py -i NotoNastaliqUrdu.ttf -a NotoSerif-Regular.ttf \
  -m mappings/arabic/arabic-romanization.csv -o /tmp/demo -opt -bs 1.0
pytest tests/test_thai_false_clusters.py tests/test_thai_repeat_mark.py
```

To wire a new mapping into the production batch build, add a line to
the `build-fonts` matrix in
[`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml),
modelled on the existing entries, then push.

---

## Korean (Hangul) — Revised Romanization — `--hangul-rr`

```sh
wing-font --hangul-rr \
  -i input_fonts/NotoSansKR-VariableFont_wght.ttf \
  -a 'input_fonts/NotoSans-VariableFont_wdth,wght.ttf' \
  -o outputs/WingSansHangulRR -f "Wing Sans Hangul RR"
```

Every Hangul syllable gets its Revised Romanization (RR, 2000 standard)
above it, as it's pronounced in context. There is no mapping CSV: RR is
regular phonology, and almost every sound change depends only on the final
consonant of one syllable and the initial of the next, so the readings come
from ~100 pair rules in `hangul_rr_handler.py`:

| Rule | Example | Labels |
| --- | --- | --- |
| Liaison | 한국어 | han · gu · geo |
| Nasalization | 국물, 합니다 | gung · mul, ham · ni · da |
| ㄹ assimilation | 신라, 독립 | sil · la, dong · nip |
| ㅎ aspiration | 좋고, 맞히다 | jo · ko, ma · chi · da |
| Palatalization | 같이, 굳히다, 붙여 | ga · chi, gu · chi · da, bu · chyeo |

`--hangul-rr-color` adds a COLR layer that draws exactly the rewritten
letters (the "ng" and "n" in dong · nim) in an accent colour. It is off by
default; apps without colour-font support show plain text either way.

**How it differs from the CJK pipeline.** Readings are not baked into one
composite per character+reading: context-aware RR would need 56,280 such
glyphs (each syllable × its reachable initial and final variants) plus the
11,172 outlines, over the 65,535 `maxp` cap. Instead each syllable keeps its
own (scaled) outline and `ccmp` appends a zero-advance label glyph drawn
centred above it:

1. **decompose**: `uniXXXX → uniXXXX I V [F]` (invisible jamo markers)
2. **boundary**: chain-context rules rewrite the F / I markers at each
   final+initial boundary (only pieces that change are substituted)
3. **label**: ligatures `I V [F] →` one of ~3,400 label glyphs; 3-piece
   ligatures sit in their own lookup that runs first

So IVS / DIY manual corrections don't apply in this mode, and options that
only the mapping pipeline uses (`-m`, `--diy-annotations`, `-opt`,
`--cell-width`, `--invert`, …) are rejected with an error instead of being
silently ignored. The output keeps the base font's Hangul syllables plus the
punctuation and compatibility jamo Korean text uses (“ ” … · 「」 ㅋㅋ ㅠㅠ,
without labels). The base font's own GSUB/GPOS are dropped (precomposed
syllables need none), which is why this path can compile its rules with
feaLib. A full build is ~20 s; output ~790 KB
WOFF2 with colour.

**Limits.** A font can't see word boundaries, word classes or the lexicon:
- ㄱ/ㄷ/ㅂ before ㅎ keeps the h, RR's rule for nouns (묵호 Mukho, 집현전
  Jiphyeonjeon). Verbs aspirate in RR (잡혀 japyeo), but the font shows
  jap · hyeo.
- ㄴ-insertion in compounds (학여울 shows ha · gyeo · ul, RR hangnyeoul).
- Lexical exceptions (신문로, RR sinmunno) and RR's personal-name exception.
`tests/test_hangul_rr.py` checks 40 official RR examples, documents those
limits, and compares the shaped labels with the reference rules.

Wrap Korean at spaces (`word-break: keep-all` on the web): a line break
between two syllables of a word also breaks the sound change across it.

---

## CI / batch build

[`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml)
runs on every push to `main`. Its `build-fonts` matrix invokes
`wing-font.py` once per output font (82 entries) — but only on a cache
miss: the fonts are cached on a hash of `python/**` (minus `*.md`) and
the workflow file, so web-only pushes reuse them. The five Wing Sans
families (Jyutping, Yale, Guoyu, Putonghua, Tâi-lô) are not built here;
they're downloaded from the
[Wing-Font/wing-sans-chinese](https://github.com/Wing-Font/wing-sans-chinese)
release. WOFF2 files are deployed with the site at
<https://wing-font.chunlaw.io/fonts/>; TTFs go to a rolling
`build-<sha>` GitHub Release (the 3 most recent are kept).

---

## Architecture deep-dive

### `build_glyph.py` — glyph composition

For every entry in `char_mapping` (char → {annotation: (target_glyph_name,
variant_index)}), opens a `TTGlyphPen`, draws the base character through
a `TransformPen` (scale + Y offset), then draws each annotation character
through another `TransformPen` (smaller scale + X offset to center +
upper Y offset). The first variant reuses the original glyph name; later
variants get freshly minted `wingfontNNNNNN` names that go straight into
the output font's `glyf` table. Unless the glyph budget forbids it, each
mapped character also gets a **bare** scaled glyph (`wingfontbare…`, no
annotation) — the target of `字0`, IVS `VS256` and the DIY path.
`generate_mark_glyphs` draws the DIY marks (`wingfontmark…`): annotation
only, zero advance, ink shifted back one em over the preceding base.

Un-annotated glyphs (most of the font) are scaled down with the same
`base_scale` so the whole font is visually consistent.

### `chain_context_handler.py` — `ccmp` builder (was `calt`)

Uses `fontTools.otlLib.builder.ChainContextSubstBuilder` to build a
Chain Contextual Substitution lookup. For each multi-character word in
the mapping, emits a rule that says "when these glyphs appear in this
order, run lookup *N* at position *i* to swap to the right variant."
The subordinate lookups are `SingleSubstBuilder`s, one per variant
slot (0..9), populated as a side effect of walking the words.

The lookup is **appended** to the font's existing GSUB
(`gsub.LookupList.Lookup.append(...)`) so the source font's 80+ existing
lookups (`vert`, `vrt2`, `locl`, `ss01..ss20`, the source's own `calt`)
all survive. Then `utils.register_feature_lookup` wires the new lookup
into the `ccmp` `FeatureRecord` on every script/langsys.

**Why `ccmp` and not `calt`?** This used to be a `calt` (Contextual
Alternates) lookup, which is what the OT spec was written for. It
works in browsers (HarfBuzz) and TextEdit (CoreText via Cocoa text).
But Apple's iWork typesetter — Pages, Keynote, Numbers — silently
suppresses `calt` on CJK text runs even when the user has "Contextual
Alternates" toggled on; PDF export from those apps also embeds the
unsubstituted glyphs. Tagging the run as Traditional Chinese in Pages
didn't help, ruling out a language-system selection problem. `ccmp`
(Glyph Composition/Decomposition) is required-by-spec — shapers MUST
apply it and there's no user-facing toggle — so the rules now land
under `ccmp` and apply universally. Lookup body is identical; only the
feature tag changed. Trade-off: users can no longer disable the
annotations via an app's "Contextual Alternates" toggle. See the
docstring in `chain_context_handler.py` for the full rationale.

A defensive `add_subtable_break()` is inserted every 50 rules so no
single subtable approaches the OpenType 64 KB offset limit — fontTools'
own auto-splitter has bugs (`AttributeError` on
`OTTableWriter.repeatIndex`, `UnboundLocalError` on `newLen`) that this
sidesteps.

### `liga_handler.py` — ligature substitution under `ccmp`

Uses `LigatureSubstBuilder` to emit two kinds of rules per polyphonic
character, both starting from the character's default glyph:

* `(default, '0')` → bare glyph (no annotation), and `(default,
  <decimal digits of N>)` → the N-th reading, 1-indexed (`字1` = default).
  Readings 1–9 are a single component (`(行,'2')`); 10 and up spell the
  number out (`(行,'1','1')` → 11th reading). Full-width digits `０`–`９`
  get identical rules. fontTools orders ligatures in a set
  longest-first, so the longest valid number wins and a number with no
  matching variant falls back to its longest prefix, leaving the extra
  digits as literal text. (An earlier design made every variant glyph a
  ligature start so a trailing digit could re-pick; that's incompatible
  with reading a multi-digit number, so selection now always restarts
  from the base character — editing the trailing number re-selects
  because the whole run reshapes.)
* `(default, '丅', '零/一/二/…')` → same mapping via the IME-friendly
  trigger (single numeral, variants 1–9; use the digit number or IVS for
  higher indices).

The module is named `liga_handler` because the lookup *type* is still
GSUB Type 4 (Ligature Substitution) — that hasn't changed. What changed
is the feature *tag* the lookup is registered under: it used to be the
OpenType `liga` feature, and is now `ccmp`. Reason: Apple's iWork
typesetter silently suppresses `liga` on CJK runs even when the user
toggles "Ligatures" on, so `行丅一` would render as three separate
glyphs in Pages no matter what. Moving these rules to `ccmp`
(required-by-spec, applied universally) makes the digit-override and
trigger-fallback paths fire everywhere with no app-side toggle. The
trade-off — users lose the ability to disable annotation overrides via
an app setting — is acceptable for an annotation font.

Same `add_subtable_break()` chunking as the chain handler, with the
slight wrinkle that `LigatureSubstBuilder` keys its sentinel by
`(SUBTABLE_BREAK_, location)` so we pass a monotonically-increasing
counter to avoid dict-key collisions that would silently drop all
breaks after the first.

### `ivs_handler.py` — cmap format-14 (IVS) supplement

For each polyphonic character, emits one cmap format-14 entry per
reading, default included, numbered from VS17 (`U+E0100`) in the sorted
order of the annotation strings (not the weight order, so the numbers
stay stable when weights change). Two fixed slots follow: `VS255` →
muted variant and `VS256` → bare glyph.

IVS lives entirely outside GSUB, so it can't interfere with the ccmp
chain-context and ligature lookups above. Every modern shaper
(HarfBuzz, CoreText, DirectWrite) honours format-14 at cmap-lookup
time, no feature toggle, no script suppression — making this the
cleanest possible technical path. The catch is human-facing: a
Variation Selector is zero-width, so an `行 + U+E0100` sequence is
indistinguishable from a bare `行` in any font without our IVS table.
The existing ligature paths in `liga_handler.py` stay
copy-paste-portable as a fallback, so we ship IVS as a SUPPLEMENT
rather than a replacement.

Practical caveat on input: typing a VS without IME help is awkward.
Power users on Japanese IMEs (which expose IVS for kanji shape
variants), macOS Character Viewer, or Adobe's Glyphs panel get this
path for free; most other users will still reach for the ligature
paths.

### `utils.register_feature_lookup`

Tiny helper that exists because the chain and liga handlers used to
duplicate ~40 lines each of script/langsys walking. Now both just call
`register_feature_lookup(gsub, 'ccmp', lookup_index)`. The helper also
force-creates `hani` / `latn` / `kana` / `hang` / `bopo` script records
if missing, so CoreText finds the feature under whichever script tag it
picks for the text run.

### Subsetting

`wing-font.py` calls `fontTools.subset.Subsetter` with an explicit keep
list: the variant glyphs (`wingfontNNNNNN`), bare glyphs, DIY marks and
the full-width characters DIY inputs use, the IVS selectors, the base
font's Latin / punctuation / U+25CC, common CJK punctuation, **plus 丅
and 零一二三四五六七八九**
(those last 11 are easy to forget — without them the 丅+numeral
fallback silently breaks even though the rules exist in GSUB).
Subsetter trims the source font from ~30 MB down to ~200–500 KB per
output.

---

## Why not use `feaLib`?

`feaLib`'s `addOpenTypeFeatures` (the standard "compile a `.fea` file
into a font" path) **replaces** any existing `GSUB` table:

> *Note that this replaces any features currently present.*  
> — `fontTools.feaLib.builder.addOpenTypeFeatures` docstring

Our source fonts (Chiron, NotoSerif) have 80+ carefully-built lookups
across 36 features that we want to keep. So we use `otlLib.builder`
directly — same high-level abstraction (`ChainContextSubstBuilder`,
`LigatureSubstBuilder`, `SingleSubstBuilder`) but additive: it gives us
`Lookup` objects we can append to the existing `LookupList`. The cost
is having to wire `lookup_index` ourselves and call
`register_feature_lookup` to plumb features into all scripts/langsyses.

---

## Related

* **[`../web/`](../web/)** — the React + Vite site in this same repo.
  It bundles this pipeline into a Web Worker via Pyodide so anyone can
  generate a font in their browser with no Python install. Same Python
  sources (the `web/scripts/sync-python.mjs` step copies the files in
  this directory into `web/public/wingfont/` at build time).
* **[wing-font.chunlaw.io](https://wing-font.chunlaw.io/)** — the site;
  CI output is served under `/fonts/`.

---

## Further reading

* **Know the differences between Jyutping and Yale** — a short visual
  primer by lingtsi_linguistics:
  <https://www.instagram.com/p/DS0_iMdD-9G/>.

## Mapping sources

### Cantonese (廣東話)

1. [TypeDuck](https://github.com/TypeDuck-HK/schema) — main dictionary, CC BY 4.0
2. [粵語審音配詞字庫](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-can/)
3. [Cantonese Romanization Converter](https://www.kodensha.jp/webapp/cantonese/can_converter_e.html)
4. [rime-cantonese](https://github.com/rime/rime-cantonese) — word-reading corrections and default readings (via pycantonese), CC BY 4.0
5. [HKCanCor](https://pycantonese.org/data.html) — corpus frequencies for reading weights (via pycantonese), CC BY

### Taiwanese / Southern Min (河洛話)

The standard (優勢腔) `taigi-{tl,tl-toned,poj,poj-toned,tlpa,bp}.csv`
mappings and the nine 腔 (accent) variants `taigi-tl-<accent>.csv` are
built from the **MOE 教育部《臺灣台語常用詞辭典》** (sutian /
`kautian.ods`), via the ChhoeTaigi conversion of that dataset:
`KipUnicode` → Tâi-lô, `PojUnicode` → POJ (both verbatim), and the
`KipDictDialects` 語音差異 table → the per-accent variants. TLPA and 閩拼
are derived from Tâi-lô with the standard initial/final correspondences
inlined in `gen_moe_standard.py`. Multi-character words are emitted **one syllable per
character** (`一刀兩斷,it to lióng tuān`) so `csv_parser` can use them
for 多音字 disambiguation. Regenerate everything (standard schemes **and**
the nine 腔, all in the pipeline-ready per-character format) with
[`mappings/taiwanese/gen_moe_standard.py`](mappings/taiwanese/gen_moe_standard.py).

1. [教育部《臺灣台語常用詞辭典》](https://sutian.moe.edu.tw/) — authoritative readings + 語音差異 各腔 table. **Licence: CC BY-ND 3.0 TW** — verify terms before redistributing derived fonts/CSVs.
2. [ChhoeTaigi/ChhoeTaigiDatabase](https://github.com/ChhoeTaigi/ChhoeTaigiDatabase) — the dataset conversion actually consumed.

The pre-built Taiwanese fonts set the romanization in Noto Sans, which
carries the Tâi-lô / POJ combining tone marks.

TLPA and 閩拼 are derived from Tâi-lô by the standard initial/final
correspondences inlined in `gen_moe_standard.py` (`INI_TBL` / `FIN_TBL`)
— no external database.

> `kana` is **not** produced from the MOE source (no 假名 column); it
> stays the taigivs-derived file below.

The two non-Latin Taiwanese annotation systems — `taigi-tps.csv`
(方音符號 / Taiwanese Phonetic Symbols) and `taigi-kana.csv`
(台灣語假名 / Taiwanese kana) — are derived from
[ButTaiwan/taigivs](https://github.com/ButTaiwan/taigivs) (Apache-2.0;
character readings from the MOE 教育部臺灣台語常用詞辭典). Each
character's primary reading follows taigivs's 教典-sourced ordering.
TPS is emitted as standard Unicode (Bopomofo + Bopomofo Extended + tone
marks) — pair it with a Bopomofo-covering CJK font such as Noto Sans TC.
The Taiwanese-kana column is a standard-Unicode approximation (katakana
+ tone digit), since the authentic tone diacritics are taigivs's custom
font glyphs rather than encoded characters; pair it with Noto Sans JP.

1. [ButTaiwan/taigivs](https://github.com/ButTaiwan/taigivs) — 方音符號 / 台灣語假名 transcriptions (Apache-2.0)
2. [教育部臺灣台語常用詞辭典](https://sutian.moe.edu.tw/) — upstream character readings

### Mandarin (普通話 / 國語)

The `mandarin-*.csv` mappings are built from mozillazg's
MIT-licensed data, taken from its permissive upstream rather than from
any OFL-licensed font project. Per-character readings come from
`pinyin-data` (derived from the Unicode **Unihan** database —
`kTGHZ2013` / `kHanyuPinyin` / `kXHC1983` / `kMandarin` — under the
Unicode license); each character's default reading follows Unihan's
`kMandarin` field. The word/phrase readings that drive contextual
homograph (多音字) disambiguation come from `phrase-pinyin-data`. The
Taiwan (`mandarin-tw*`) variants re-derive single-character defaults
from the MOE 《國語辭典》, and the `-tc` files add traditional-character
word keys via OpenCC — see [`mappings/mandarin/NOTES.md`](mappings/mandarin/NOTES.md).

1. [mozillazg/pinyin-data](https://github.com/mozillazg/pinyin-data) — per-character readings (MIT; from Unihan)
2. [mozillazg/phrase-pinyin-data](https://github.com/mozillazg/phrase-pinyin-data) — word/phrase readings (MIT)
3. [Unicode Han Database (Unihan)](https://www.unicode.org/charts/unihan.html) — upstream reading data

The idea of baking pinyin annotations into the glyphs with contextual
disambiguation was pioneered by
[MaruTama/Mengshen-pinyin-font](https://github.com/MaruTama/Mengshen-pinyin-font)
(OFL-1.1); Wing Font does not reuse its data files, but gratefully
acknowledges it as inspiration.

### Other languages

Teochew, Japanese, Thai, Arabic, Hindi and Inuktitut each document their
sources and licences in `mappings/<lang>/NOTES.md`.

---

## Contact

[Instagram](https://instagram.com/wingfont) · [Telegram](https://t.me/wingfont) · [Sponsor on GitHub](https://github.com/sponsors/chunlaw)

## License

MIT — see [`LICENSE`](../LICENSE).
