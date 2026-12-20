# Korean (한국어)

**Romanization.** Revised Romanization (RR), South Korea's official standard
since 2000, shown above each Hangul syllable.

**How annotations are made.** There is no word list. RR follows regular
pronunciation rules, and almost every sound change depends only on the final
consonant of one syllable and the start of the next, so the font applies about
100 rules as you type:

- Liaison: 한국어 → `han · gu · geo`
- Nasalization: 국물, 합니다 → `gung · mul, ham · ni · da`
- ㄹ assimilation: 신라, 독립 → `sil · la, dong · nip`
- ㅎ aspiration: 좋고, 맞히다 → `jo · ko, ma · chi · da`
- Palatalization: 같이, 굳히다 → `ga · chi, gu · chi · da`

*Wing Sans Korean RR Color* draws the letters a sound change rewrote in orange
(the `ng` and `n` in 독립 `dong · nip`). Apps without colour-font support show
them in a single colour.

**Limitations.** A font cannot see word classes, compound boundaries or a
dictionary:

- ㄱ/ㄷ/ㅂ before ㅎ keeps the h, which is RR's rule for nouns (묵호 `mukho`).
  Verbs should merge the two: 잡혀 is `japyeo` in RR, but the font shows
  `jap · hyeo`.
- The ㄴ added inside some compounds is missed: 학여울 is `hangnyeoul` in RR, but
  the font shows `ha · gyeo · ul`.
- Irregular words (신문로, RR `sinmunno`) and the special rule for personal names
  are not covered.
- A line break inside a word also breaks the sound change across it. On the
  web, use `word-break: keep-all`.
- Readings cannot be corrected one by one: the variant digits and DIY
  annotations of the other fonts do not work here.

This is different from the *Yue Hangul* fonts, which spell **Cantonese** in
Hangul above Chinese characters.

Contributed by [Lio Lunesu](https://github.com/lionello). Rules, tests and
build command:
[`python/README.md`](https://github.com/chunlaw/wing-font-generator/blob/main/python/README.md#korean-hangul--revised-romanization----hangul-rr).
