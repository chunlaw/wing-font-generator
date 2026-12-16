<h1 align="center">Wing Font</h1>

<p align="center">
  <em>Bake pronunciation annotations directly into Chinese fonts — Cantonese Jyutping, Mandarin Pinyin, Taiwanese Tâi-lô, and more — so they render in plain text anywhere a custom font goes.</em>
</p>

<div align="center">

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Deploy to GitHub Pages](https://github.com/chunlaw/wing-font-generator/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/chunlaw/wing-font-generator/actions/workflows/deploy-pages.yml)
[![Demo Build](https://github.com/chunlaw/wing-font-generator/actions/workflows/build-demo.yml/badge.svg)](https://github.com/chunlaw/wing-font-generator/actions/workflows/build-demo.yml)
[![Live site](https://img.shields.io/badge/site-wing--font.chunlaw.io-1f7a8c.svg)](https://wing-font.chunlaw.io)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/chunlaw?label=Sponsor&logo=github)](https://github.com/sponsors/chunlaw)

</div>

[Wing Font](https://wing-font.chunlaw.io) generates OpenType fonts whose glyphs **carry their own romanization above them**. Type 行 and `hang4` appears above it; type 銀行 and the same character renders with `hong4` because the word-context disambiguation rides on OpenType `ccmp`. Readers can also override by hand: `行2` picks the 2nd reading, `行0` drops the annotation, and in builds with a DIY inventory `行０ｚａａ１` puts any listed annotation over any character. No HTML `<ruby>` markup, no separate text layers, no special apps — Word, Pages, Canva, Adobe Creative Cloud, Chrome / Firefox / Safari all just work.

The pipeline is a small Python program that adds GSUB rules to a base CJK font. The same code runs in the browser via Pyodide, so non-developers can compose their own variants without installing anything.

## Documentation

The [live site](https://wing-font.chunlaw.io) hosts the showcase, the in-browser generator, and per-platform install instructions for non-developers.

For development docs:

- **[`python/README.md`](python/README.md)** — CLI reference, GSUB pipeline architecture, mapping data sources, local test rig.
- **[`python/HYBRID_ANNOTATION_DESIGN.md`](python/HYBRID_ANNOTATION_DESIGN.md)** — how DIY annotations (`--diy-annotations`) work: shared marks, the `０` strip, the PowerPoint cmap route.
- **[`web/README.md`](web/README.md)** — React + Vite app, Pyodide worker, sync-python script, deployment notes.

## Pre-built fonts

CI builds the font set (cached on a hash of `python/**` and the workflow, so it only rebuilds when those change) and publishes it across two surfaces — WOFF2 lives on the Pages site (used by the in-page previews), TTF lives in rolling GitHub Releases (heavier file, off-loaded so the Pages bandwidth budget covers visitor traffic). Browse and download from the [showcase page](https://wing-font.chunlaw.io/showcase), or use a direct URL like:

```
https://wing-font.chunlaw.io/fonts/WingSansYueJyutping.woff2
https://github.com/chunlaw/wing-font-generator/releases/latest/download/WingSansTaigiTailo.ttf
```

The five Google Fonts families — Wing Sans Jyutping, Yale, Guoyu, Putonghua and Tâi-lô — are not built here: CI copies them from the [Wing Sans release](https://github.com/Wing-Font/wing-sans-chinese), so one family name never ships two different builds.

The `releases/latest/download/` redirect always tracks the most recent `build-<sha>` release; CI keeps the 3 most recent releases for rollback headroom and prunes older ones, so the TTF URL is stable but the bytes are not guaranteed to be byte-identical across deploys (this is a generator, not a versioned font archive).

Coverage spans:

- **Cantonese (廣東話)** — LSHK Jyutping (letters or tone marks), Yale (digits or tone marks), Lau, Wong, Guangdong, Chishima; cross-script transliteration into Thai, Katakana, Hangul, Urdu Nastaliq, Devanagari, Gurmukhi (Punjabi) and Baybayin, most with a toneless variant.
- **Cangjie (倉頡)** — input codes as the annotation.
- **Taiwanese / Southern Min (台語 / 河洛話)** — Tâi-lô (standard plus nine regional accents: Taipak, Sannkiap, Sintik, Taitiong, Lokkang, Tailam, Kohiong, Gilan, Manking), POJ, Bopomofo (TPS), Taiwanese Kana.
- **Teochew / Min Nan (潮州話)** — Peng'im (GDPI), Pe̍h-ūe-jī.
- **Mandarin (普通話 / 國語)** — Hanyu Pinyin (Mainland and Taiwan readings) and Zhuyin, with phrase-level disambiguation across the full CJK Unified Ideograph range.
- **Japanese (日本語)** — hiragana furigana from KanjiDic2 (on'yomi folded to hiragana so the whole annotation layer is one kana set), plus 熟語 word-context rules aligned from JMdict so contextual readings win (行 reads こう in 行 alone, ぎょう in 行政; 日本人 → に ほん じん). Kana and Japanese symbols carry a blank scale-only annotation so mixed kanji+kana text renders at one body size. Note that a font cannot disambiguate a kanji's reading from the *following kana* (kanji and kana are shaped as separate script runs in every text engine), so okurigana-context readings on polysemous kanji fall back to their most frequent reading — see [`python/mappings/japanese/NOTES.md`](python/mappings/japanese/NOTES.md) for the limitation and its rationale.
- **Word-unit base scripts** — beyond CJK, the pipeline can use a non-Han script (Arabic, Thai, Devanagari, …) as the *base*: each mapped word is composed into a single annotated glyph with cursive shaping / mark stacking / conjunct formation intact, reached via GSUB ligation (boundary-guarded for spaced scripts, longest-match for unspaced Thai) with GDEF ligature carets for in-word cursor movement and per-script variant override (trailing tatweel for Arabic, digit suffix for Thai/Hindi). Per-script behaviour is a data registry (`csv_parser.WORD_SCRIPTS`) so adding a script is a small code change. Pre-built fonts on this path: **Thai** (Paiboon romanization, `WingSansThaiPaiboon`), **Arabic** (DIN 31635), **Hindi** (ISO 15919) and **Inuktitut** syllabics (qaniujaaqpait romanization). Don't confuse these with the Cantonese → Thai / Devanagari / Urdu builds above, which are CJK base fonts with those scripts as *annotations*. Each language's `python/mappings/<lang>/NOTES.md` explains its data. See [`python/README.md`](python/README.md#word-unit-base-fonts-arabic-thai) for the walkthrough.

CJK bases include ChironSung HK, Noto Sans HK / TC / JP, Source Han Serif and Xiaolai SC; word-unit bases are Google Sans, Noto Sans Arabic, Hind and Noto Sans Canadian Aboriginal. See [Acknowledgements](#acknowledgements) for upstream data + font sources.

## Quick start

### Web (no install needed)

Visit [wing-font.chunlaw.io/generate](https://wing-font.chunlaw.io/generate), pick a base font + annotation font + mapping CSV (or upload your own), optionally a DIY annotation list, click Generate, and download the resulting `.woff` / `.ttf`. First generation takes ~10-15 s for Pyodide to boot; subsequent runs are warm.

### CLI / Python package

```sh
pip install wing-font
# (or the latest main: pip install "git+https://github.com/chunlaw/wing-font-generator#subdirectory=python")

wing-font fetch ChironSungHK-R.ttf NotoSerif-Regular.ttf --dest input_fonts
wing-font fetch cantonese/canto-lshk.csv cantonese/lshk.diy-annotation.csv --dest mappings
wing-font -i input_fonts/ChironSungHK-R.ttf -a input_fonts/NotoSerif-Regular.ttf \
          -m mappings/canto-lshk.csv --diy-annotations mappings/lshk.diy-annotation.csv \
          -o out/ChironSungHK-Noto-lshk -opt -as 0.13
```

From Python: `from wingfont.cli import main; main(base_font_file=..., anno_font_file=..., mapping=..., output_prefix=...)`.
The smallest end-to-end build (8 characters, fonts included, <1 s) is [`python/examples/hero/`](python/examples/hero/README.md) — start there to add a new language. Coding agents: read [`AGENTS.md`](AGENTS.md).

Inside a clone, the original form still works:

```sh
cd python
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

python wing-font.py \
  -i input_fonts/ChironSungHK-R.ttf \
  -a input_fonts/NotoSerif-Regular.ttf \
  -m mappings/cantonese/canto-lshk.csv \
  -o WingSerifYueJyutping \
  -opt -as 0.13
```

Input fonts aren't tracked in this repo — [`python/init_fonts.py`](python/init_fonts.py) fetches them from the [wing-font-hub](https://github.com/chunlaw/wing-font-hub) CDN. See [`python/README.md`](python/README.md) for the full CLI reference and pipeline walkthrough.

> **Pairing tall annotations** (Urdu Nastaliq, Thai with vowel + tone, Hangul jamo) with a low-ascent base font (e.g. Xiaolai at 880u): no flag needed. `--out-ascent` defaults to `auto`, which widens `winAscent` just enough that apps that strictly clip at it (Word, Pages, Keynote, Canva) don't truncate the tallest glyphs. Pass an integer (e.g. `1300` for Urdu) to pin a roomier value, or `off` to keep the base font's ascent. The same lever is exposed in the in-browser pipeline at `/generate` → Step 4 → Advanced → "Output ascent".

### Web dev

```sh
cd web
yarn install
yarn dev
```

`yarn dev` first runs `scripts/sync-python.mjs` to copy the Python sources from `../python/` into `web/public/wingfont/`, then starts Vite.

## Repository layout

```
wing-font-generator/
├── python/        # Source of truth — font-generation pipeline (CLI + library)
├── web/           # React + Vite app that runs the pipeline in-browser via Pyodide
└── .github/workflows/
    ├── deploy-pages.yml   # Matrix builds 82 fonts (+5 copied from the Wing Sans release) + web app → Pages + rolling TTF release
    ├── build-demo.yml     # Validation-only web build on pushes
    └── publish-pypi.yml   # Publishes the `wing-font` package
```

`python/` is the single source of truth. The Python files under `web/public/wingfont/` are **generated** by `web/scripts/sync-python.mjs` on every web build — don't edit them directly.

A sibling repo, [`chunlaw/wing-font-hub`](https://github.com/chunlaw/wing-font-hub), hosts the source `.ttf` files used as input by the pipeline (Noto Sans HK, ChironSung HK, Huninn, Source Han Serif, etc.). Keeping them out of this repo keeps clones lightweight and avoids LFS quota concerns.

## Examples

- **[Showcase](https://wing-font.chunlaw.io/showcase)** — every pre-built font with a rotating sample of dialect-appropriate lyrics, plus direct `.ttf` / `.woff2` download buttons. Shareable URLs via `?fonts=` query string.
- **[Specimen pages](https://wing-font.chunlaw.io/specimen/WingSansYueJyutping)** — single-font large-size preview with a custom-text field.
- **[Generate](https://wing-font.chunlaw.io/generate)** — the 6-step in-browser pipeline (fonts → mappings → DIY annotations → parameters → generate → preview, download + CSS snippet).

## Contributing

Wing Font is never finished. Three areas where help has the highest impact:

- **Code** — bug reports, fixes, and improvements via [GitHub issues](https://github.com/chunlaw/wing-font-generator/issues) and pull requests.
- **Design** — annotation placement, font choices, proportions. Conversations happen in the [Telegram group](https://t.me/wingfont).
- **Data** — additional dialect mappings, or improvements to default readings for polyphonic characters. Telegram group is the right place to start.

The [About page](https://wing-font.chunlaw.io/about) on the live site explains each contribution area in more detail.

## Changelog

Notable changes ship via [GitHub Releases](https://github.com/chunlaw/wing-font-generator/releases) and the commit history on `main`.

## License

This project is licensed under the terms of the **MIT license** — see [`LICENSE`](LICENSE).

Input fonts and mapping data carry their own licenses (the fonts are mostly **SIL OFL 1.1**). See [`LICENSES.md`](LICENSES.md) and the [Acknowledgements page](https://wing-font.chunlaw.io/credits) for per-font and per-dataset attribution.

## Acknowledgements

Wing Font stands on the shoulders of excellent open-source data and fonts. Full credits live at <https://wing-font.chunlaw.io/credits>; the headline contributions:

### Prior art

- [Mengshen pinyin font (萌神拼音字體)](https://github.com/MaruTama/Mengshen-pinyin-font) — MaruTama. A Chinese font with pinyin annotations built into the glyphs, first released in July 2019. Since v1.0 (November 2020) it picks polyphone readings from context with OpenType GSUB (`rclt`). Wing Font takes the same approach.

### Fonts

- [Noto Sans, Noto Sans HK / TC / SC / JP / KR / Arabic / Gurmukhi / Tagalog / Canadian Aboriginal, Noto Nastaliq Urdu](https://fonts.google.com/noto) — Google
- [Hind](https://github.com/itfoundry/hind) — Indian Type Foundry
- [ChironSung HK / ChironHei HK](https://github.com/chiron-fonts) — chiron-fonts
- [Huninn (jf-openhuninn)](https://github.com/justfont/open-huninn-font) — justfont
- [Source Han Serif](https://github.com/adobe-fonts/source-han-serif) — Adobe
- [Xiaolai SC](https://github.com/lxgw/Xiaolai-Sansserif) — lxgw
- [Noto Serif](https://fonts.google.com/noto/specimen/Noto+Serif) — Google
- [M PLUS 1m / Rounded 1c](https://github.com/coz-m/mplus_outline_fonts) — Coji Morishita
- [Google Sans Thai](https://github.com/itfoundry/google-sans-thai) — Cadson Demak / IT Foundry

### Romanization data

- **Cantonese** — [TypeDuck](https://github.com/TypeDuck-HK/schema) (CC BY 4.0), [rime-cantonese](https://github.com/rime/rime-cantonese) (CC BY 4.0), [HKCanCor](https://pycantonese.org/data.html) (CC BY), [粵語審音配詞字庫 (CUHK)](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-can/), [Cantonese Romanization Converter (Kodensha)](https://www.kodensha.jp/webapp/cantonese/can_converter_e.html)
- **Taiwanese / Southern Min** — MOE [《臺灣台語常用詞辭典》](https://sutian.moe.edu.tw/) via [ChhoeTaigi](https://github.com/ChhoeTaigi/ChhoeTaigiDatabase); ButTaiwan's [taigivs](https://github.com/ButTaiwan/taigivs)
- **Teochew** — [learn-teochew](https://github.com/learn-teochew/learn-teochew.github.io), [parsetc](https://github.com/learn-teochew/parsetc)
- **Mandarin** — mozillazg's [pinyin-data](https://github.com/mozillazg/pinyin-data) + [phrase-pinyin-data](https://github.com/mozillazg/phrase-pinyin-data); [Unicode Han Database (Unihan)](https://www.unicode.org/charts/unihan.html); MOE 《國語辭典》 for Taiwan defaults; [OpenCC](https://github.com/BYVoid/OpenCC)
- **Japanese** — [KANJIDIC2 and JMdict](https://www.edrdg.org/) (EDRDG, CC BY-SA 4.0)
- **Thai** — [thai-ink](python/mappings/thai/NOTES.md) hand-curated vocabulary + [PyThaiNLP](https://github.com/PyThaiNLP/pythainlp) word list
- **Inuktitut** — Nunavut Hansard Inuktitut–English corpus (NRC, CC BY 4.0); [qaniujaaqpait](https://github.com/ColemanHaley/qaniujaaqpait) (MIT)
- **Arabic / Hindi** — see [`arabic/NOTES.md`](python/mappings/arabic/NOTES.md) and [`hindi/NOTES.md`](python/mappings/hindi/NOTES.md)

## Contact

[Instagram](https://instagram.com/wingfont) · [Telegram](https://t.me/wingfont) · [Sponsor on GitHub](https://github.com/sponsors/chunlaw)
