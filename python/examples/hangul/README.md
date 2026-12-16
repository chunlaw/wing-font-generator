# Hangul example — Korean with Revised Romanization

82 Hangul syllables with context-aware Revised Romanization (RR) above each
one, built in about a second. Unlike the CJK builds there is no mapping CSV:
`--hangul-rr` generates RR from rules, including the sound changes across
syllable boundaries.

```sh
pip install ./python          # from the repo root; gives the `wing-font` command
cd python
wing-font --hangul-rr \
          -i examples/hangul/NotoSansKR-hangul-subset.ttf \
          -a examples/hangul/NotoSans-hangul-subset.ttf \
          -o outputs/WingHangulExample -f WingHangulExample
```

Type 독립문 같이 한국어 in the output font and the readings follow the sound
changes: dong · nim · mun, ga · chi, han · gu · geo. Add `--hangul-rr-color`
to draw the rewritten letters (the "ng" and "n" in dong · nim) in an accent
colour.

`tests/test_hangul_rr.py` builds this font through the real CLI and checks
the shaped labels against official RR examples and the reference rules.

## Inputs

| File | What | Licence |
| --- | --- | --- |
| `NotoSansKR-hangul-subset.ttf` | Noto Sans KR, instanced at wght 400 and cut to the 82 syllables of the test words plus some Korean punctuation and jamo | SIL OFL 1.1 — `OFL-NotoSansKR.txt` |
| `NotoSans-hangul-subset.ttf` | Noto Sans, instanced at wght 400 / wdth 100 and cut to `a–z 0–9 space` | SIL OFL 1.1 — `OFL-NotoSans.txt` |

Both fonts are subsets made with fontTools (see AGENTS.md → "Make a small
fixture font"); the full fonts come from `wing-font fetch`
(`NotoSansKR-VariableFont_wght.ttf`, `NotoSans-VariableFont_wdth,wght.ttf`).
