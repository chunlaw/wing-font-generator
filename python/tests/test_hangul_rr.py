"""Korean `--hangul-rr` mode (examples/hangul/README.md).

Builds the 82-syllable example through the real CLI, shapes words with
HarfBuzz and checks every syllable's label against official Revised
Romanization examples and against the reference rules in
hangul_rr_handler.romanize_syllables (which the GSUB rules implement).
"""

from __future__ import annotations

import functools
import itertools
import random
import sys
from pathlib import Path

import pytest
import uharfbuzz as hb
from fontTools.ttLib import TTFont

PY_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PY_ROOT))

from wingfont.cli import run  # noqa: E402
from wingfont.hangul_rr_handler import romanize_syllables  # noqa: E402

EXAMPLE = PY_ROOT / "examples" / "hangul"
BASE = EXAMPLE / "NotoSansKR-hangul-subset.ttf"
ANNO = EXAMPLE / "NotoSans-hangul-subset.ttf"

# Official RR examples (National Institute of Korean Language) the rules
# reproduce: liaison, nasalization, ㄹ assimilation, ㅎ aspiration,
# palatalization, cluster finals.
OFFICIAL = {
    "한국어": "hangugeo", "백마": "baengma", "종로": "jongno",
    "왕십리": "wangsimni", "별내": "byeollae", "신라": "silla",
    "해돋이": "haedoji", "같이": "gachi", "굳히다": "guchida",
    "좋고": "joko", "놓다": "nota", "묵호": "mukho",
    "집현전": "jiphyeonjeon", "압구정": "apgujeong",
    "낙동강": "nakdonggang", "합덕": "hapdeok", "한라산": "hallasan",
    "독립문": "dongnimmun", "국물": "gungmul", "합니다": "hamnida",
    "설날": "seollal", "않아": "ana", "읽어": "ilgeo", "값이": "gapsi",
    "밝은": "balgeun", "안녕하세요": "annyeonghaseyo", "서울": "seoul",
    "부산": "busan", "대한민국": "daehanminguk",
    "감사합니다": "gamsahamnida", "닭": "dak", "싫어": "sireo",
    "옷이": "osi", "꽃이": "kkochi", "부엌에": "bueoke", "밭이": "bachi",
    "맞히다": "machida", "앉히다": "anchida",   # ㅈ/ㄵ + ㅎ aspiration
    "붙여": "buchyeo", "닫혀": "dachyeo",       # palatalization before ㅕ
}
# Rules that depend on word boundaries or the lexicon: a font can't see
# them, so these document the known gap (RR in the comment).
KNOWN_LIMITS = {
    "신문로": "sinmullo",    # lexical exception, RR sinmunno
    "학여울": "hagyeoul",    # ㄴ-insertion in compounds, RR hangnyeoul
    "알약": "aryak",         # ㄴ-insertion, RR allyak
    # ㄱ/ㄷ/ㅂ + ㅎ keeps the h, RR's rule for nouns (묵호 Mukho, 집현전
    # Jiphyeonjeon, both in OFFICIAL); verbs aspirate, RR japyeo.
    "잡혀": "japhyeo",
}


@functools.lru_cache(maxsize=None)
def _shaper(font_path):
    return (hb.Font(hb.Face(hb.Blob.from_file_path(str(font_path)))),
            TTFont(font_path).getGlyphOrder())


def _shape_labels(font_path, text):
    font, order = _shaper(font_path)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, {})
    names = [order[i.codepoint] for i in buf.glyph_infos]
    # Each syllable is followed by exactly one zero-advance label glyph.
    assert all(names[k + 1].startswith("hrr.L.") for k in range(0, len(names), 2)), names
    labels = []
    for name in names[1::2]:
        text_, *flags = name[len("hrr.L."):].split(".")
        head, tail = map(int, flags[0].split("_")) if flags else (0, 0)
        labels.append((text_, head, tail))
    return labels


@pytest.fixture(scope="module")
def built(tmp_path_factory):
    out = tmp_path_factory.mktemp("hangul")
    plain, color = out / "WingHangulExample", out / "WingHangulExampleColor"
    run(["--hangul-rr", "-i", str(BASE), "-a", str(ANNO),
         "-o", str(plain), "-f", "WingHangulExample"])
    run(["--hangul-rr", "--hangul-rr-color", "--no-woff2", "-i", str(BASE),
         "-a", str(ANNO), "-o", str(color), "-f", "WingHangulExampleColor"])
    return Path(f"{plain}.ttf"), Path(f"{color}.ttf")


def test_outputs_and_names(built):
    plain, color = built
    assert plain.with_suffix(".woff2").stat().st_size > 0
    font = TTFont(plain)
    assert font["name"].getDebugName(1) == "WingHangulExample"
    assert "COLR" not in font
    assert "COLR" in TTFont(color) and "CPAL" in TTFont(color)
    # labels sit above the em box: the clipping ascent must clear them
    label_top = max(getattr(font["glyf"][g], "yMax", 0)
                    for g in font.getGlyphOrder() if g.startswith("hrr.L."))
    assert font["OS/2"].usWinAscent >= label_top


@pytest.mark.parametrize("word,expected", OFFICIAL.items())
def test_official_rr_examples(built, word, expected):
    labels = _shape_labels(built[0], word)
    assert "".join(t for t, _, _ in labels) == expected


@pytest.mark.parametrize("word,shown", KNOWN_LIMITS.items())
def test_known_limits_are_documented(built, word, shown):
    assert "".join(t for t, _, _ in _shape_labels(built[0], word)) == shown


def test_matches_reference_rules(built):
    """Every pair of fixture syllables, plus random longer runs, shape to
    exactly the reference rules — including which letters are coloured."""
    plain, color = built
    syllables = sorted({c for w in list(OFFICIAL) + list(KNOWN_LIMITS) for c in w})
    words = ["".join(p) for p in itertools.product(syllables, repeat=2)]
    rng = random.Random(0)
    words += ["".join(rng.choice(syllables) for _ in range(rng.randint(3, 6)))
              for _ in range(300)]
    for word in words:
        ref = romanize_syllables(word)
        assert _shape_labels(color, word) == ref, word
        assert _shape_labels(plain, word) == [(t, 0, 0) for t, _, _ in ref], word


def test_coloured_letters(built):
    assert _shape_labels(built[1], "독립문") == [("dong", 0, 2), ("nim", 1, 1), ("mun", 0, 0)]
    assert _shape_labels(built[1], "같이") == [("ga", 0, 0), ("chi", 2, 0)]


def test_keeps_punctuation_and_jamo(built):
    """Korean punctuation and compatibility jamo stay in the font (no label)."""
    cmap = TTFont(built[0]).getBestCmap()
    assert all(ord(c) in cmap for c in "“”‘’…·「」『』〈〉《》ㅋㅠ")
    assert _shape_labels_or_none(built[0], "ㅋㅋ") is None


def _shape_labels_or_none(font_path, text):
    font, order = _shaper(font_path)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, {})
    names = [order[i.codepoint] for i in buf.glyph_infos]
    return [n for n in names if n.startswith("hrr.")] or None


def test_mapping_still_required_without_hangul_rr(tmp_path):
    with pytest.raises(SystemExit):
        run(["-i", str(BASE), "-a", str(ANNO), "-o", str(tmp_path / "x")])


@pytest.mark.parametrize("extra", [
    ["-m", "x.csv"], ["--diy-annotations", "d.csv"], ["--invert"],
    ["--anno-below"], ["-opt"], ["--cell-width", "1.2"],
    ["--anno-spacing", "0.1"], ["--mark-x-offset", "0.1"],
    ["--trigger-char", ""],
])
def test_hangul_rr_rejects_ignored_options(tmp_path, capsys, extra):
    with pytest.raises(SystemExit):
        run(["--hangul-rr", "-i", str(BASE), "-a", str(ANNO),
             "-o", str(tmp_path / "x"), *extra])
    assert "doesn't use" in capsys.readouterr().err


def test_color_needs_hangul_rr(tmp_path, capsys):
    with pytest.raises(SystemExit):
        run(["--hangul-rr-color", "-i", str(BASE), "-a", str(ANNO),
             "-m", "x.csv", "-o", str(tmp_path / "x")])
    assert "needs --hangul-rr" in capsys.readouterr().err
