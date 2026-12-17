#!/usr/bin/env node
/**
 * sync-python.mjs — copy the canonical Python sources from ../python/
 * into ./public/wingfont/ so the Pyodide worker can fetch them at runtime.
 *
 * Why this exists:
 *   wing-font-generator's CLI and Pyodide pipeline share the same .py
 *   sources. Before the monorepo merge they lived in two repos and had
 *   to be hand-copied — easy to forget, silently broke the demo. Now
 *   `python/` is the single source of truth and Vite picks the files up
 *   as static assets via this sync step.
 *
 * When this runs:
 *   `yarn dev` and `yarn build` invoke this script before Vite starts
 *   (see package.json scripts). The output directory `public/wingfont/`
 *   is gitignored — only the source under `python/` is checked in.
 *
 * Layout:
 *   the `python/wingfont/` package is copied flat into public/wingfont/;
 *   the worker writes it to /home/pyodide/wingfont/ (the package dir) and
 *   does `import wingfont.runner`. Data files (CSVs, fonts) sit alongside.
 */

import { readdirSync } from "node:fs";
import { copyFile, mkdir, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const WEB_DIR = join(HERE, "..");
const REPO_ROOT = join(WEB_DIR, "..");
const PYTHON_DIR = join(REPO_ROOT, "python");
const TARGET = join(WEB_DIR, "public", "wingfont");
// The Pyodide worker imports this JSON to know which Python modules
// to copy into its virtual filesystem at boot. Single source of truth
// = the MANIFEST below; this file is regenerated on every sync so the
// worker and the manifest can never drift. Gitignored.
const WORKER_MANIFEST_OUT = join(
  WEB_DIR, "src", "workers", "pyodideFiles.generated.json"
);

// [source path under python/, dest path under public/wingfont/]
//
// Edit this list when adding a new Python module that should be visible
// to the Pyodide pipeline, a new default mapping, or a new bundled font.
const MANIFEST = [
  // The `wingfont` package. Copied flat into public/wingfont/, which the
  // worker writes to /home/pyodide/wingfont/ — i.e. the package directory
  // itself — and imports as `wingfont.runner` with /home/pyodide on sys.path.
  ["wingfont/__init__.py", "__init__.py"],
  ["wingfont/cli.py", "cli.py"],
  ["wingfont/csv_parser.py", "csv_parser.py"],
  ["wingfont/build_glyph.py", "build_glyph.py"],
  ["wingfont/chain_context_handler.py", "chain_context_handler.py"],
  ["wingfont/ivs_handler.py", "ivs_handler.py"],
  ["wingfont/check_cmap_reachability.py", "check_cmap_reachability.py"], // GSUB-only glyph check
  ["wingfont/liga_handler.py", "liga_handler.py"],
  ["wingfont/word_liga_handler.py", "word_liga_handler.py"],
  ["wingfont/diy_handler.py", "diy_handler.py"], // DIY manual-annotation inventory (CSV A → PUA)
  ["wingfont/mark_input_handler.py", "mark_input_handler.py"], // DIY typed-romanization ligatures
  ["wingfont/mark_strip_handler.py", "mark_strip_handler.py"], // DIY base-strip chain sub + GDEF mark class
  ["wingfont/hangul_rr_handler.py", "hangul_rr_handler.py"], // --hangul-rr (Korean RR, rule-based)
  ["wingfont/utils.py", "utils.py"],
  ["wingfont/runner.py", "runner.py"],

  // Mapping CSVs we ship as built-in preset options in Step 2. Keep the
  // list in sync with the `BUILT_IN_MAPPINGS` array in
  // web/src/utils/wingfontPresets.ts — both should reference the same
  // set of files.
  ["mappings/cantonese/canto-lshk.csv", "mappings/canto-lshk.csv"],
  ["mappings/cantonese/canto-yale.csv", "mappings/canto-yale.csv"],
  ["mappings/cantonese/canto-yale-marks.csv", "mappings/canto-yale-marks.csv"],
  ["mappings/cantonese/canto-lau.csv", "mappings/canto-lau.csv"],
  ["mappings/cantonese/canto-wong.csv", "mappings/canto-wong.csv"],
  ["mappings/cantonese/canto-guangdong.csv", "mappings/canto-guangdong.csv"],
  ["mappings/cantonese/canto-chishima.csv", "mappings/canto-chishima.csv"],
  ["mappings/cantonese/canto-thai.csv", "mappings/canto-thai.csv"],
  ["mappings/cantonese/canto-korean.csv", "mappings/canto-korean.csv"],
  ["mappings/cantonese/canto-katakana.csv", "mappings/canto-katakana.csv"],
  ["mappings/cantonese/canto-filipino.csv", "mappings/canto-filipino.csv"],
  ["mappings/cantonese/canto-urdu.csv", "mappings/canto-urdu.csv"],
  // Arabic-base word-unit mapping (NEW tier): each Arabic word
  // composes into one annotated glyph with DIN 31635 romanization
  // stacked above. Starter set of ~130 common words hand-curated;
  // expand via gen_arabic_romanization.py.
  ["mappings/arabic/arabic-romanization.csv", "mappings/arabic-romanization.csv"],
  // Toneless / decorative variants (tone digit stripped) — souvenir use.
  ["mappings/cantonese/canto-thai-notone.csv", "mappings/canto-thai-notone.csv"],
  ["mappings/cantonese/canto-korean-notone.csv", "mappings/canto-korean-notone.csv"],
  ["mappings/cantonese/canto-katakana-notone.csv", "mappings/canto-katakana-notone.csv"],
  ["mappings/cantonese/canto-filipino-notone.csv", "mappings/canto-filipino-notone.csv"],
  ["mappings/cantonese/canto-urdu-notone.csv", "mappings/canto-urdu-notone.csv"],
  ["mappings/cantonese/canto-hindi.csv", "mappings/canto-hindi.csv"],
  ["mappings/cantonese/canto-punjab.csv", "mappings/canto-punjab.csv"],
  ["mappings/cantonese/canto-hindi-notone.csv", "mappings/canto-hindi-notone.csv"],
  ["mappings/cantonese/canto-punjab-notone.csv", "mappings/canto-punjab-notone.csv"],
  ["mappings/cangjie.csv", "mappings/cangjie.csv"],
  // Mandarin, two regional standards:
  //   • mandarin-cn.csv — Mainland 普通話 (also Singapore / Malaysia),
  //     numeric-tone pinyin over the full Unihan range (~95k rows).
  //   • mandarin-tw-toned.csv / mandarin-tw-zhuyin.csv — Taiwan 國語 from
  //     the MOE 國語辭典 alone (tone-marked pinyin / 注音, ~11k chars).
  ["mappings/mandarin/mandarin-cn.csv", "mappings/mandarin-cn.csv"],
  ["mappings/mandarin/mandarin-tw-toned.csv", "mappings/mandarin-tw-toned.csv"],
  ["mappings/mandarin/mandarin-tw-zhuyin.csv", "mappings/mandarin-tw-zhuyin.csv"],
  // DIY manual-annotation inventories (`input,annotation`) — Step 3
  // presets for --diy-annotations (type 字０ｚａａ１ → zaa1 over 字).
  ["diy-mappings/cantonese/lshk.diy-annotation.csv", "diy/lshk.diy-annotation.csv"],
  ["diy-mappings/cantonese/yale.diy-annotation.csv", "diy/canto-yale.diy-annotation.csv"],
  ["diy-mappings/cantonese/yale-marks.diy-annotation.csv", "diy/canto-yale-marks.diy-annotation.csv"],
  ["diy-mappings/cantonese/lau.diy-annotation.csv", "diy/canto-lau.diy-annotation.csv"],
  ["diy-mappings/cantonese/wong.diy-annotation.csv", "diy/canto-wong.diy-annotation.csv"],
  ["diy-mappings/cantonese/guangdong.diy-annotation.csv", "diy/canto-guangdong.diy-annotation.csv"],
  ["diy-mappings/cantonese/chishima.diy-annotation.csv", "diy/canto-chishima.diy-annotation.csv"],
  ["diy-mappings/cantonese/thai.diy-annotation.csv", "diy/canto-thai.diy-annotation.csv"],
  ["diy-mappings/cantonese/thai-notone.diy-annotation.csv", "diy/canto-thai-notone.diy-annotation.csv"],
  ["diy-mappings/cantonese/korean.diy-annotation.csv", "diy/canto-korean.diy-annotation.csv"],
  ["diy-mappings/cantonese/korean-notone.diy-annotation.csv", "diy/canto-korean-notone.diy-annotation.csv"],
  ["diy-mappings/cantonese/katakana.diy-annotation.csv", "diy/canto-katakana.diy-annotation.csv"],
  ["diy-mappings/cantonese/katakana-notone.diy-annotation.csv", "diy/canto-katakana-notone.diy-annotation.csv"],
  ["diy-mappings/cantonese/filipino.diy-annotation.csv", "diy/canto-filipino.diy-annotation.csv"],
  ["diy-mappings/cantonese/filipino-notone.diy-annotation.csv", "diy/canto-filipino-notone.diy-annotation.csv"],
  ["diy-mappings/cantonese/urdu.diy-annotation.csv", "diy/canto-urdu.diy-annotation.csv"],
  ["diy-mappings/cantonese/urdu-notone.diy-annotation.csv", "diy/canto-urdu-notone.diy-annotation.csv"],
  ["diy-mappings/cantonese/hindi.diy-annotation.csv", "diy/canto-hindi.diy-annotation.csv"],
  ["diy-mappings/cantonese/hindi-notone.diy-annotation.csv", "diy/canto-hindi-notone.diy-annotation.csv"],
  ["diy-mappings/cantonese/punjab.diy-annotation.csv", "diy/canto-punjab.diy-annotation.csv"],
  ["diy-mappings/cantonese/punjab-notone.diy-annotation.csv", "diy/canto-punjab-notone.diy-annotation.csv"],
  ["diy-mappings/cantonese/siddham.diy-annotation.csv", "diy/canto-siddham.diy-annotation.csv"],
  ["diy-mappings/mandarin/pinyin.diy-annotation.csv", "diy/pinyin.diy-annotation.csv"],
  ["diy-mappings/mandarin/zhuyin.diy-annotation.csv", "diy/zhuyin.diy-annotation.csv"],
  ["diy-mappings/taiwanese/sutian.diy-annotation.csv", "diy/sutian.diy-annotation.csv"],
  // Japanese — kanji → kana furigana (音読み in katakana, 訓読み in
  // hiragana) from KanjiDic2, plus 熟語 word-context rows aligned from
  // JMdict so 行 reads コウ in 行政 but いく alone. Drives the
  // WingSansJapaneseFurigana / WingHandJapaneseFurigana showcase fonts.
  ["mappings/japanese/japanese-onkun.csv", "mappings/japanese-onkun.csv"],
  // Taiwanese / Southern Min (河洛話) mappings — surfaced as Step 2
  // presets for the Noto Sans TC + Huninn pairing. The standard (優勢腔)
  // reading data is the MOE 臺灣台語常用詞辭典 (sutian / kautian.ods) via
  // ChhoeTaigi — KipUnicode→Tâi-lô, PojUnicode→POJ, TLPA/BP derived. Word
  // entries are space-separated per character so they drive 多音字
  // disambiguation. Two diacritic schemes + four numeric-tone schemes.
  ["mappings/taiwanese/taigi-tl-toned.csv", "mappings/taigi-tl-toned.csv"],
  ["mappings/taiwanese/taigi-poj-toned.csv", "mappings/taigi-poj-toned.csv"],
  ["mappings/taiwanese/taigi-tl.csv", "mappings/taigi-tl.csv"],
  ["mappings/taiwanese/taigi-poj.csv", "mappings/taigi-poj.csv"],
  ["mappings/taiwanese/taigi-tlpa.csv", "mappings/taigi-tlpa.csv"],
  ["mappings/taiwanese/taigi-bp.csv", "mappings/taigi-bp.csv"],
  // Nine 腔 (accent) variants in Tâi-lô, from the same sutian 語音差異
  // table — one reading per accent survey point. Tâi-lô tone-diacritic.
  ["mappings/taiwanese/taigi-tl-taipak.csv", "mappings/taigi-tl-taipak.csv"],
  ["mappings/taiwanese/taigi-tl-sannkiap.csv", "mappings/taigi-tl-sannkiap.csv"],
  ["mappings/taiwanese/taigi-tl-sintik.csv", "mappings/taigi-tl-sintik.csv"],
  ["mappings/taiwanese/taigi-tl-taitiong.csv", "mappings/taigi-tl-taitiong.csv"],
  ["mappings/taiwanese/taigi-tl-lokkang.csv", "mappings/taigi-tl-lokkang.csv"],
  ["mappings/taiwanese/taigi-tl-tailam.csv", "mappings/taigi-tl-tailam.csv"],
  ["mappings/taiwanese/taigi-tl-kohiong.csv", "mappings/taigi-tl-kohiong.csv"],
  ["mappings/taiwanese/taigi-tl-gilan.csv", "mappings/taigi-tl-gilan.csv"],
  ["mappings/taiwanese/taigi-tl-manking.csv", "mappings/taigi-tl-manking.csv"],
  // Non-Latin Taiwanese annotation: 方音符號 (TPS, bopomofo-extended —
  // pair with a Bopomofo-covering CJK font like Noto Sans TC) and
  // 台灣語假名 (Taiwanese kana — pair with Noto Sans JP). Derived from
  // ButTaiwan/taigivs (Apache-2.0; readings from MOE 教典).
  ["mappings/taiwanese/taigi-tps.csv", "mappings/taigi-tps.csv"],
  ["mappings/taiwanese/taigi-kana.csv", "mappings/taigi-kana.csv"],
  // Teochew / Min Nan (潮州話) mappings — surfaced as Step 2 presets for
  // the Noto Sans TC + Huninn pairing. Two diacritic schemes (tlo,
  // duffus) plus four numeric-tone schemes (gdpi, ggnn, dieghv, sinwz).
  // Source: learn-teochew teochew_scrape.json readings, converted with
  // the parsetc parser. Keep in sync with BUILT_IN_MAPPINGS.
  ["mappings/teochew/teochew-gdpi.csv", "mappings/teochew-gdpi.csv"],
  ["mappings/teochew/teochew-duffus.csv", "mappings/teochew-duffus.csv"],
  ["mappings/teochew/teochew-tlo.csv", "mappings/teochew-tlo.csv"],
  ["mappings/teochew/teochew-ggnn.csv", "mappings/teochew-ggnn.csv"],
  ["mappings/teochew/teochew-dieghv.csv", "mappings/teochew-dieghv.csv"],
  ["mappings/teochew/teochew-sinwz.csv", "mappings/teochew-sinwz.csv"],
  // Yue dialect tables from 泛粵大典 (JyutdictOpenData, CC BY-SA 4.0),
  // regenerated by python/mappings/jyutdict/gen_jyutdict.py. Every CSV
  // there is a preset (BUILT_IN_MAPPINGS lists them from jyutdict.ts).
  ...readdirSync(join(PYTHON_DIR, "mappings", "jyutdict"))
    .filter((f) => f.endsWith(".csv"))
    .map((f) => [`mappings/jyutdict/${f}`, `mappings/${f}`]),

  // Built-in fonts surfaced as preset options in Step 1. Keep in sync
  // with `BUILT_IN_BASE_FONTS` in wingfontPresets.ts. The Chiron fonts
  // weigh 5–25 MB each — they're the dominant chunk of public/ — but
  // the curated set is intentional for a good first-run UX.
  //
  ["input_fonts/NotoSerif-Regular.ttf", "NotoSerif-Regular.ttf"],
  ["input_fonts/ChironSungHK-R.ttf", "ChironSungHK-R.ttf"],
  ["input_fonts/ChironSungHK-R-It.ttf", "ChironSungHK-R-It.ttf"],
  ["input_fonts/ChironHeiHK-R.ttf", "ChironHeiHK-R.ttf"],
  ["input_fonts/ChironHeiHK-B.ttf", "ChironHeiHK-B.ttf"],
  // Script-specific annotation fonts paired with the canto-thai /
  // canto-katakana / canto-korean mappings above. Renamed for URL
  // cleanliness: Google Sans's source filename has commas in it
  // ("GoogleSans-VariableFont_GRAD,opsz,wght.ttf") which need URL
  // encoding; the Noto Sans pair gets "-VF" in place of
  // "-VariableFont_wght" for the same reason.
  [
    "input_fonts/GoogleSans-VariableFont_GRAD,opsz,wght.ttf",
    "GoogleSans-VF.ttf",
  ],
  ["input_fonts/NotoSansJP-VariableFont_wght.ttf", "NotoSansJP-VF.ttf"],
  ["input_fonts/NotoSansKR-VariableFont_wght.ttf", "NotoSansKR-VF.ttf"],
  // Urdu (Nastaʿlīq) annotation font for the canto-urdu mapping.
  // Same "-VF" rename for URL cleanliness.
  [
    "input_fonts/NotoNastaliqUrdu-VariableFont_wght.ttf",
    "NotoNastaliqUrdu-VF.ttf",
  ],
  // Noto Sans Arabic (Naskh) — used as the BASE in the experimental
  // word-unit pipeline that pairs Arabic vocabulary with DIN 31635
  // romanization. Variable axes (wdth + wght) collapsed to a
  // URL-friendly "-VF" name. See arabic-romanization.csv mapping.
  [
    "input_fonts/NotoSansArabic-VariableFont_wdth,wght.ttf",
    "NotoSansArabic-VF.ttf",
  ],
  // Baybayin (Tagalog script) annotation font for canto-filipino.
  // Static Regular — no rename needed.
  [
    "input_fonts/NotoSansTagalog-Regular.ttf",
    "NotoSansTagalog-Regular.ttf",
  ],
  // Devanagari annotation font for canto-hindi (static Regular).
  ["input_fonts/Hind-Regular.ttf", "Hind-Regular.ttf"],
  // Gurmukhi annotation font for canto-punjab. Variable; renamed to
  // "-VF" to drop the comma in the source filename (like Google Sans).
  [
    "input_fonts/NotoSansGurmukhi-VariableFont_wdth,wght.ttf",
    "NotoSansGurmukhi-VF.ttf",
  ],
  // Taiwanese / Southern Min showcase pairing: Noto Sans TC base CJK
  // font + Huninn (jf-openhuninn) annotation font carrying the Tâi-lô
  // / POJ tone marks. Keep in sync with BUILT_IN_BASE_FONTS /
  // BUILT_IN_ANNO_FONTS in wingfontPresets.ts.
  // Noto Sans TC is the variable font, bundled under its own name so
  // the Step 1 picker shows the weight slider. The default weight
  // resolves to Regular (400) — see defaultAxisLocation in
  // GenerateContext — and wing-font.py auto-instances the variable
  // base to a static master before composition (CLI + Pyodide alike).
  [
    "input_fonts/NotoSansTC-VariableFont_wght.ttf",
    "NotoSansTC-VariableFont_wght.ttf",
  ],
  // Noto Sans HK — Hong-Kong-styled CJK base font. Same variable
  // `wght` axis as Noto Sans TC / SC, same auto-instance behaviour.
  // Used by the Cantonese showcase default set so HK readers see
  // HK-locale glyph forms (字 / 為 / 起 / 緣 / 緊 follow HK
  // conventions rather than TW conventions).
  [
    "input_fonts/NotoSansHK-VariableFont_wght.ttf",
    "NotoSansHK-VariableFont_wght.ttf",
  ],
  // Simplified-Chinese sibling of Noto Sans TC. Same `wght` variable
  // axis; ship the variable file so the Step 1 weight slider works.
  [
    "input_fonts/NotoSansSC-VariableFont_wght.ttf",
    "NotoSansSC-VariableFont_wght.ttf",
  ],
  ["input_fonts/Huninn-Regular.ttf", "Huninn-Regular.ttf"],
  // Huninn variant whose combining tone diacritics are purpose-drawn
  // for tonemark-romanization output (粵拼 LSHK / Tâi-lô / POJ) instead
  // of relying on the font's stock combining-mark behaviour. Powers
  // the NotoSansHK-Huninn-tonemark showcase pairing. Pair as the
  // ANNOTATION font alongside a CJK base like Noto Sans HK / TC.
  ["input_fonts/Huninn-Regular-tonemark.ttf", "Huninn-Regular-tonemark.ttf"],
  // Mengshen-equivalent Mandarin pairing (普通話 pinyin). Source Han
  // Serif + M+ 1m reproduces Mengshen's Serif product; Xiaolai + M+
  // Rounded 1c reproduces its Handwritten product (M+ Rounded is an
  // OFL stand-in for Mengshen's non-OFL SetoFontSP). All four are SIL
  // OFL-1.1 and USER-SUPPLIED — drop the TTFs into python/input_fonts/
  // under these names. sync warns "missing" and skips until they exist,
  // so adding the rows here is safe ahead of the binaries landing.
  // Keep in sync with BUILT_IN_BASE_FONTS / BUILT_IN_ANNO_FONTS.
  ["input_fonts/SourceHanSerif-Regular.ttf", "SourceHanSerif-Regular.ttf"],
  ["input_fonts/XiaolaiSC-Regular.ttf", "XiaolaiSC-Regular.ttf"],
  ["input_fonts/mplus-1m-medium.ttf", "mplus-1m-medium.ttf"],
  ["input_fonts/MPLUSRounded1c-Regular.ttf", "MPLUSRounded1c-Regular.ttf"],

  // Third-party wheels — emscripten/wasm Python packages that
  // micropip pulls in at worker boot. The filename here MUST match
  // the URL hard-coded in wingfontWorker.ts; if you swap the wheel
  // (e.g. after bumping Pyodide across an ABI boundary), update
  // both files in lockstep. See python/wheels/README.md for the
  // refresh procedure.
  [
    "wheels/uharfbuzz-0.55.0-cp310-abi3-pyodide_2025_0_wasm32.whl",
    "wheels/uharfbuzz-0.55.0-cp310-abi3-pyodide_2025_0_wasm32.whl",
  ],
];

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  // Sanity-check the source exists before nuking the target.
  if (!(await exists(PYTHON_DIR))) {
    console.error(
      `ERROR: ${PYTHON_DIR} does not exist. Run this script from inside ` +
        `wing-font-generator/web/, or check that the python/ sibling ` +
        `directory hasn't been moved.`,
    );
    process.exit(1);
  }

  // Wipe the target before copying so removed/renamed source files don't
  // leave stale copies that would silently still be served by Vite.
  await rm(TARGET, { recursive: true, force: true });
  await mkdir(TARGET, { recursive: true });

  let copied = 0;
  let failed = 0;
  for (const [src, dest] of MANIFEST) {
    const srcPath = join(PYTHON_DIR, src);
    const destPath = join(TARGET, dest);
    try {
      if (!(await exists(srcPath))) {
        console.warn(`  ! missing: ${src}`);
        failed += 1;
        continue;
      }
      await mkdir(dirname(destPath), { recursive: true });
      await copyFile(srcPath, destPath);
      copied += 1;
    } catch (err) {
      console.error(`  x ${src}: ${err.message}`);
      failed += 1;
    }
  }

  const relTarget = relative(WEB_DIR, TARGET);
  console.log(
    `sync-python: ${copied} file(s) copied to ${relTarget}/${
      failed ? `, ${failed} missing/failed` : ""
    }`,
  );

  // ── Worker manifest (generated) ──────────────────────────────────
  //
  // wingfontWorker.ts boots Pyodide and writes every entry in this
  // list into its virtual filesystem at /home/pyodide/wingfont/.
  // Anything that ends in .py is a module Python's import path needs
  // to resolve; non-.py entries (font binaries, mapping CSVs,
  // wheels) are fetched on demand later and don't belong here.
  //
  // We derive this list from the MANIFEST so adding a new Python
  // module is a one-place edit. The worker imports the resulting
  // JSON via TypeScript's `resolveJsonModule`, which type-checks the
  // shape at build time. The file is regenerated on every sync run
  // (npm `sync` script, invoked by both `dev` and `build`) so the
  // worker can never see a stale list relative to public/wingfont/.
  const pythonFiles = MANIFEST
    .map(([, dest]) => dest)
    .filter((dest) => dest.endsWith(".py"));
  await mkdir(dirname(WORKER_MANIFEST_OUT), { recursive: true });
  await writeFile(
    WORKER_MANIFEST_OUT,
    JSON.stringify(pythonFiles, null, 2) + "\n",
  );
  const relManifest = relative(WEB_DIR, WORKER_MANIFEST_OUT);
  console.log(
    `sync-python: wrote ${pythonFiles.length} Python module path(s) to ${relManifest}`,
  );

  // Exit non-zero if anything failed so CI doesn't quietly ship a broken
  // bundle (e.g. a manifest entry that's been deleted from python/).
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
