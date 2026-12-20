/**
 * Translation tables for the Wing Font Web app.
 *
 * Adding a new string:
 *   1. Add a key in BOTH `zh` and `en` below. Keys are plain strings,
 *      organised by feature area (header, home, generate.step1, ...).
 *   2. In a component, call `t("your.key")` from `useTranslation()`.
 *
 * Adding a new language:
 *   - Add it to the `Language` union in ./LanguageContext.tsx.
 *   - Add a top-level entry to `TRANSLATIONS` below with the same key
 *     set as `zh` and `en`. Missing keys fall back to `en` then to the
 *     key string itself.
 */
import { JA } from "./ja";

export type Language = "zh" | "en" | "ja";
export const LANGUAGES: Language[] = ["zh", "en", "ja"];

// Every key that appears in any locale. Build-time type check ensures we
// don't reference a key from a component that doesn't exist anywhere.
export type TranslationKey =
  // Header
  | "header.title"
  | "header.cta.generate"
  | "header.cta.showcase"
  | "header.cta.notes"
  | "header.cta.learnMore"
  | "header.cta.sponsor"
  | "notes.title"
  | "notes.subtitle"
  | "notes.help.text"
  | "notes.help.link"
  | "notes.contact.text"
  | "notes.contact.link"
  | "header.lang.toggle"
  | "header.theme.toggle"
  // Mobile drawer — the left-side nav surface that replaced the
  // popover Menu on <md viewports. It absorbs the nav-flavored
  // footer links so the mobile page can ship without a 3-column
  // footer hanging off the bottom.
  | "drawer.more"
  | "drawer.social"
  | "drawer.close"
  // Footer
  | "footer.license"
  | "footer.about.title"
  | "footer.about.body"
  | "footer.links.title"
  | "footer.links.generate"
  | "footer.links.showcase"
  | "footer.links.source"
  | "footer.links.credits"
  | "footer.links.cli"
  | "footer.links.reportError"
  | "footer.links.terms"
  | "footer.links.privacy"
  | "footer.credit"
  // Legal pages
  | "legal.terms.title"
  | "legal.privacy.title"
  | "legal.effectiveDate"
  // Per-route SEO meta — consumed by useDocumentMeta. Keep titles
  // under ~60 chars so Google search results don't truncate them.
  // Descriptions are 140-160 chars (the Google snippet width). The
  // {name} placeholder in specimen.* gets interpolated with the
  // font's displayName by the page component.
  | "meta.home.title"
  | "meta.home.description"
  | "meta.showcase.title"
  | "meta.showcase.description"
  | "meta.specimen.title"
  | "meta.specimen.description"
  | "meta.generate.title"
  | "meta.generate.description"
  | "meta.about.title"
  | "meta.about.description"
  | "meta.credits.title"
  | "meta.credits.description"
  | "meta.terms.title"
  | "meta.terms.description"
  | "meta.privacy.title"
  | "meta.privacy.description"
  | "ack.hero.title"
  | "ack.hero.tagline"
  | "ack.intro"
  | "ack.dataQuality.title"
  | "ack.dataQuality.body"
  | "ack.prior.title"
  | "ack.prior.body"
  | "ack.prior.mengshen"
  | "ack.taigi.title"
  | "ack.taigi.body"
  | "ack.taigi.sutian"
  | "ack.taigi.chhoetaigi"
  | "ack.taigi.taigivs"
  | "ack.teochew.title"
  | "ack.teochew.body"
  | "ack.teochew.learnteochew"
  | "ack.teochew.parsetc"
  | "ack.jyutdict.title"
  | "ack.jyutdict.body"
  | "ack.jyutdict.opendata"
  | "ack.fonts.title"
  | "ack.fonts.body"
  | "ack.fonts.notosanstc"
  | "ack.fonts.notosanssc"
  | "ack.fonts.notosanshk"
  | "ack.fonts.notosansjp"
  | "ack.fonts.notosanskr"
  | "ack.fonts.chironsung"
  | "ack.fonts.chironhei"
  | "ack.fonts.sourcehanserif"
  | "ack.fonts.xiaolai"
  | "ack.fonts.huninn"
  | "ack.fonts.notoserif"
  | "ack.fonts.mplus1m"
  | "ack.fonts.mplusrounded"
  | "ack.fonts.googlesansthai"
  | "ack.canto.title"
  | "ack.canto.typeduck"
  | "ack.canto.cuhk"
  | "ack.canto.kodensha"
  | "ack.mandarin.title"
  | "ack.mandarin.body"
  | "ack.mandarin.pinyindata"
  | "ack.mandarin.phrasepinyindata"
  | "ack.mandarin.unihan"
  | "ack.mandarin.moedict"
  | "ack.thai.title"
  | "ack.thai.body"
  | "ack.thai.tcahk"
  | "ack.thai.pythainlp"
  | "ack.inuktitut.title"
  | "ack.inuktitut.body"
  | "ack.inuktitut.hansard"
  | "ack.inuktitut.qaniujaaqpait"
  | "ack.license"
  | "ack.cta.showcase"
  // Home
  | "home.hero.title"
  | "home.hero.tagline"
  | "home.faq.title"
  | "home.faq.q1"
  | "home.faq.a1"
  | "home.faq.q2"
  | "home.faq.a2"
  | "home.faq.q3"
  | "home.faq.a3"
  | "home.faq.q4"
  | "home.faq.a4"
  | "home.faq.q5"
  | "home.faq.a5"
  | "home.faq.q6"
  | "home.faq.a6"
  | "home.hero.sampleCaption"
  | "home.hero.cta.generate"
  | "home.hero.cta.showcase"
  | "home.platforms.title"
  | "home.platforms.body"
  | "home.platforms.free"
  | "home.platforms.learnMoreTitle"
  | "home.platforms.learnMoreSubtitle"
  | "home.platforms.tabs.canva"
  | "home.platforms.tabs.affinity"
  | "home.platforms.tabs.adobe"
  | "home.platforms.tabs.word"
  | "home.platforms.tabs.powerpoint"
  | "home.platforms.tabs.iwork"
  | "home.platforms.tabs.web"
  | "home.platforms.tabs.windows"
  | "home.platforms.tabs.macos"
  | "home.platforms.tabs.linux"
  | "home.platforms.tabs.ereader"
  | "home.what.title"
  | "home.what.body"
  | "home.how.title"
  | "home.how.body"
  | "home.features.title"
  | "home.features.f1.title"
  | "home.features.f1.body"
  | "home.features.f2.title"
  | "home.features.f2.body"
  | "home.features.f3.title"
  | "home.features.f3.body"
  | "home.features.f4.title"
  | "home.features.f4.body"
  | "home.features.f5.title"
  | "home.features.f5.body"
  // Showcase (existing Main page)
  | "showcase.tryIt"
  | "common.toFullWidth"
  | "showcase.share"
  | "showcase.shareCopied"
  | "showcase.shareFailed"
  | "showcase.refreshFonts"
  | "showcase.upload"
  | "showcase.uploadAdded"
  | "showcase.uploadBadFormat"
  | "showcase.uploadTooLarge"
  | "showcase.uploadReadFailed"
  | "showcase.emptyHint"
  | "showcase.allFonts"
  | "specimen.reportError"
  | "showcase.userFonts.zh"
  | "showcase.userFonts.en"
  | "picker.dialect"
  | "picker.font"
  | "picker.noOptions"
  | "picker.addAriaLabel"
  | "specimen.editorAriaLabel"
  | "specimen.about.title"
  | "specimen.about.summary"
  | "specimen.about.language"
  | "specimen.about.scheme"
  | "specimen.about.base"
  | "specimen.about.annotation"
  | "specimen.about.mapping"
  | "specimen.about.license"
  | "specimen.about.siblings"
  // Step 1 — recent (user-generated) fonts cache
  | "step1.recentFonts.title"
  | "step1.recentFonts.pin"
  | "step1.recentFonts.unpin"
  | "step1.recentFonts.pinCap"
  | "step1.recentFonts.remove"
  | "step1.recentFonts.clearAll"
  | "step1.recentFonts.clearConfirm"
  | "step1.recentFonts.redownloadTtf"
  | "step1.recentFonts.redownloadWoff"
  | "step1.recentFonts.justNow"
  | "step1.recentFonts.minutesAgo"
  | "step1.recentFonts.hoursAgo"
  | "step1.recentFonts.daysAgo"
  | "step1.recentFonts.viewSpecimen"
  | "step4.family.collisionHint"
  | "step4.family.tooLong"
  // Typography controls (shared across /showcase + /specimen)
  | "displayOptions.toggle"
  | "displayOptions.fontSize"
  | "displayOptions.letterSpacing"
  | "displayOptions.reset"
  // About page
  | "about.hero.title"
  | "about.hero.tagline"
  | "about.origin.title"
  | "about.origin.body"
  | "about.opensource.title"
  | "about.opensource.body"
  | "about.dialects.title"
  | "about.dialects.body"
  | "home.who.title"
  | "home.who.body"
  | "about.contribute.title"
  | "about.contribute.intro"
  | "about.contribute.code.title"
  | "about.contribute.code.body"
  | "about.contribute.design.title"
  | "about.contribute.design.body"
  | "about.contribute.data.title"
  | "about.contribute.data.body"
  | "about.support.title"
  | "about.support.body"
  | "about.cta.generate"
  | "about.cta.showcase"
  | "about.cta.telegram"
  | "about.cta.github"
  // Generate (top-level)
  | "generate.title"
  | "generate.runtime.ready"
  | "generate.runtime.loading"
  | "generate.button.generate"
  | "generate.button.generating"
  | "generate.button.next"
  | "generate.button.back"
  | "generate.button.regenerate"
  | "generate.error.prefix"
  // Generate step labels
  | "generate.step1.label"
  | "generate.step2.label"
  | "generate.step3.label"
  | "generate.step4.label"
  | "generate.step5.label"
  | "generate.step6.label"
  | "step3.title"
  | "step3.description"
  | "step3.preset"
  | "step3.none"
  | "step3.custom"
  | "step3.upload"
  | "step3.clear"
  | "step3.loaded"
  | "step3.example"
  | "step3.needsOptimize"
  | "step3.format"
  // Step 1 — fonts
  | "step1.title"
  | "step1.description"
  | "step1.base.label"
  | "step1.base.hint"
  | "step1.anno.label"
  | "step1.anno.hint"
  | "step1.upload"
  | "step1.useDefault"
  | "step1.presetLabel"
  | "step1.variableAxes"
  | "step1.preview.title"
  | "step1.preview.hint"
  | "step1.preview.notLoaded"
  | "step1.parseError"
  // Step 2 — mappings
  | "step2.title"
  | "step2.description"
  | "step2.import.button"
  | "step2.import.useDefault"
  | "step2.import.preset"
  | "step2.import.presetCustom"
  | "step2.import.presetCategory"
  | "step2.import.presetChoose"
  | "step2.export.button"
  | "step2.clear.button"
  | "step2.count"
  | "step2.search.placeholder"
  | "step2.add.button"
  | "step2.add.chars"
  | "step2.add.annos"
  | "step2.add.weight"
  | "step2.add.weightHint"
  | "step2.add.commit"
  | "step2.col.chars"
  | "step2.col.annos"
  | "step2.col.weight"
  | "step2.col.actions"
  | "step2.empty"
  | "step2.coverage.baseOk"
  | "step2.coverage.baseMissing"
  | "step2.coverage.annoOk"
  | "step2.coverage.annoMissing"
  | "step2.coverage.show"
  | "step2.coverage.hide"
  | "step2.coverage.baseLabel"
  | "step2.coverage.annoLabel"
  | "step2.coverage.andMore"
  | "step2.confirmDelete"
  // Step 4 — parameters
  | "step4.title"
  | "step4.description"
  | "step4.family"
  | "step4.familyHint"
  | "step4.advancedSectionLabel"
  | "step4.triggerChar.label"
  | "step4.triggerChar.hint"
  | "step4.triggerChar.hintDisabled"
  | "step4.outAscent.label"
  | "step4.outAscent.hint"
  | "step4.cli.sectionLabel"
  | "step4.cli.helperText"
  | "step4.cli.copyTooltip"
  | "step4.cli.copiedTooltip"
  | "step4.cli.copyAriaLabel"
  | "step4.baseScale"
  | "step4.annoScale"
  | "step4.annoSpacing"
  | "step4.yOffset"
  | "step4.invert"
  | "step4.optimize"
  | "step4.preview.title"
  | "step4.preview.description"
  | "step4.preview.updating"
  | "step4.preview.firstRun"
  | "step4.preview.idle"
  | "step4.preview.sampledLabel"
  | "step4.preview.customLabel"
  | "step4.preview.notReady"
  | "step4.preview.showGuides"
  | "step4.previewText.label"
  | "step4.previewText.placeholder"
  | "step4.previewText.helper"
  // Step 5 — log
  | "step5.title"
  | "step5.description"
  | "step5.empty"
  | "step5.run.idle"
  | "step5.run.running"
  | "step5.copy"
  | "step5.copied"
  // Step 6 — preview + download
  | "step6.title"
  | "step6.description"
  | "step6.noResult"
  | "step6.sampleText"
  | "step6.download.ttf"
  | "step6.download.woff"
  | "step6.cssSnippet.title"
  | "step6.cssSnippet.button"
  | "step6.cssSnippet.copy"
  | "step6.cssSnippet.copied"
  | "step6.cssSnippet.hint"
  | "step6.cssSnippet.close"
  | "step6.cssSnippet.designAppTitle"
  | "step6.cssSnippet.designAppHint";

export const TRANSLATIONS: Record<Language, Record<TranslationKey, string>> = {
  zh: {
    // Header
    "header.title": "Wing Font",
    "header.cta.generate": "自製字體",
    "header.cta.showcase": "字體展示",
    "header.cta.notes": "語言註記",
    "header.cta.learnMore": "了解更多！",
    "notes.title": "語言註記",
    "notes.subtitle": "各語言嘅註音方式、拼音方案、資料來源同限制。",
    "notes.help.text": "呢啲註音由社群維護。發現錯讀，或者想為你熟悉嘅語言出一分力？",
    "notes.help.link": "協助改善",
    "notes.contact.text": "無論你係母語者、學緊嘅人、語言學愛好者，定係單純有興趣 —— 只要想幫手修正或者補充註音，都歡迎搵我哋，冇任何門檻。",
    "notes.contact.link": "加入 Telegram 群組",
    "header.cta.sponsor": "捐助",
    "header.lang.toggle": "切換語言",
    "header.theme.toggle": "切換主題",
    // Mobile drawer
    "drawer.more": "其他連結",
    "drawer.social": "社交網絡",
    "drawer.close": "關閉",
    // Footer
    "footer.license": "MIT License（自由及開源軟件）",
    "footer.about.title": "關於 Wing Font",
    "footer.about.body":
      "Wing Font 是一套開源工具，讓任何人都可以為粵語、倉頡等任何標註方式自製字體。所有計算都在你的瀏覽器內進行，毋須上傳檔案。",
    "footer.links.title": "連結",
    "footer.links.generate": "自製字體",
    "footer.links.showcase": "字體展示",
    "footer.links.source": "原始碼（GitHub）",
    "footer.links.credits": "鳴謝",
    "footer.links.cli": "命令列版本",
    "footer.links.reportError": "回報標注錯誤",
    "footer.links.terms": "使用條款",
    "footer.links.privacy": "私隱政策",
    "footer.credit": "由 chunlaw 設計與開發",
    "legal.terms.title": "使用條款",
    "legal.privacy.title": "私隱政策",
    "legal.effectiveDate": "生效日期：{date}",
    "meta.home.title": "Wing Font — 粵拼字體、拼音字體、注音字體免費下載",
    "meta.home.description":
      "免費開源標注字體，讀音直接印喺每個字形度 —— 粵拼字體（粵語／廣東話拼音字體）、拼音、注音、台羅等等，支援中文各方言、日文、泰文、阿拉伯文等，幫少數族裔學生讀中文。Word、Pages、Canva、瀏覽器直接打字就得，PowerPoint 用免費增益集。",
    "meta.showcase.title": "全部標注字體：粵拼、耶魯、拼音、注音、台羅 | Wing Font",
    "meta.showcase.description":
      "瀏覽並下載全部預先生成嘅標注字體 —— 粵拼、耶魯、拼音、注音、台羅、潮拼、振假名、泰文、阿拉伯文等，免費使用（SIL OFL 1.1）。",
    "meta.specimen.title": "{name}：{scheme}字體免費下載（{dialect}）| Wing Font",
    "meta.specimen.description":
      "{name}：免費{dialect}字體，將讀音標注直接印喺每個字之上。由 Wing Font 將開源底字同標注字體合成。可即時預覽並下載 TTF／WOFF2，開源並依 SIL OFL 1.1 授權。",
    "meta.generate.title": "粵拼／拼音字體生成器：自製標注字體 | Wing Font",
    "meta.generate.description":
      "揀一隻底字、一份對應表、調好參數，即時喺瀏覽器內生成你專屬嘅標注字體。免註冊、免安裝、所有運算喺本機完成。",
    "meta.about.title": "關於 | Wing Font",
    "meta.about.description":
      "Wing Font 係一個免費開源項目，將粵拼、拼音、台羅等讀音直接合成入字形，支援中文各方言、日文、泰文、阿拉伯文等。",
    "meta.credits.title": "鳴謝 | Wing Font",
    "meta.credits.description":
      "Wing Font 所依賴嘅開源資料同字體 —— 思源黑體、昭源宋體、小賴、開蕓、TypeDuck、mozillazg pinyin-data 等。",
    "meta.terms.title": "使用條款 | Wing Font",
    "meta.terms.description":
      "Wing Font 使用條款 —— 免費開源標注字體生成工具嘅授權與責任範圍。",
    "meta.privacy.title": "私隱政策 | Wing Font",
    "meta.privacy.description":
      "Wing Font 私隱政策 —— 所有字體生成完全於你瀏覽器內進行；無賬戶、無追蹤、無第三方分析工具。",
    // Acknowledgements page
    "ack.hero.title": "鳴謝",
    "ack.hero.tagline": "Wing Font 站喺好多開源資料庫同字體嘅肩膊上。",
    "ack.intro":
      "以下係令到 Wing Font 各種方言標注得以實現嘅開源資料庫同字體。多謝佢哋嘅無私分享。",
    "ack.dataQuality.title": "資料來源同準確性",
    "ack.dataQuality.body":
      "Wing Font 係一個個人開源項目，作者並非語言學者。每一份預生成字體嘅拼音對應表，原始資料都嚟自下面列出嘅上游開源項目；但各個來源嘅格式、用詞、聲調符號慣例都唔同，所以資料係透過**人手編輯、正則轉換，加上 AI 輔助工具**（LLM 用嚟清理數據、程式化轉換用嚟統一聲調同詞語切分、有覆蓋唔到嘅地方亦會生成 fallback 讀音）正規化、去重、消歧。\n\n換言之，**錯誤難免** —— 多音字嘅預設讀音可能揀錯、某啲方言變體可能漏咗、多字詞嘅切分可能唔啱、聲調連讀（tone sandhi）嘅邊界個案有機會處理唔到。\n\n如果你係母語使用者、語言學者，或者單純眼利見到出錯，**歡迎你[喺 GitHub 提 issue](https://github.com/chunlaw/wing-font-generator/issues) 或者[加入 Telegram 群組](https://t.me/wingfont)** 指正——修正會喺下一次 CI 構建發佈。",
    "ack.prior.title": "前人作品",
    "ack.prior.body":
      "喺漢字字體入面內建注音，再用 OpenType 按上下文揀多音字讀音，呢個做法唔係 Wing Font 首創。Wing Font 用嘅係同一個方法。",
    "ack.prior.mengshen":
      "內建漢語拼音嘅中文字體，2019 年 7 月首次發佈；2020 年 11 月 v1.0 起用 OpenType GSUB（rclt）按上下文自動揀多音字讀音。",
    "ack.taigi.title": "臺語／河洛話　字音資料",
    "ack.taigi.body":
      "臺語（河洛話）嘅標準（優勢腔）讀音同九種「腔」嘅語音差異，源自教育部《臺灣台語常用詞辭典》（CC BY-ND 3.0 TW），台羅／白話字直接取自辭典，TLPA／閩拼則由台羅推導。多字詞逐字標音，可用作多音字辨義。",
    "ack.taigi.sutian":
      "教育部《臺灣台語常用詞辭典》（sutian / kautian.ods）—— 漢字標準讀音及「語音差異」各腔資料嘅權威來源。授權：創用 CC 姓名標示－禁止改作 3.0 臺灣。",
    "ack.taigi.chhoetaigi":
      "ChhoeTaigi 開源資料庫，提供與辭典一致嘅 KipUnicode（台羅）／PojUnicode（白話字）欄位，係本站實際使用嘅資料轉換版本。",
    "ack.taigi.taigivs":
      "方音符號（注音）同台灣語假名嘅轉寫資料（Apache-2.0），字音源自教育部臺灣台語常用詞辭典。",
    "ack.teochew.title": "潮州話　字音資料",
    "ack.teochew.body":
      "潮州話嘅漢字同詞語讀音（廣東拼音）源自 learn-teochew 項目嘅開源字音資料，再用 parsetc 解析器轉換成潮拼／潮羅／白話字等唔同拼音方案。",
    "ack.teochew.learnteochew":
      "潮州話漢字／詞語讀音字庫（teochew_scrape.json，廣東拼音），亦係首頁「家己个歌，家己唱；家己个字，家己揀。」示範句嘅出處。",
    "ack.teochew.parsetc":
      "潮州話拼音解析及轉換工具，將廣東拼音讀音轉成潮羅、白話字、潮語、家己儂拼音、新文字等方案。",
    "ack.jyutdict.title": "粵語（各地）　字音資料",
    "ack.jyutdict.body":
      "各地粵語字體（台山、江門、南寧、湛江等 31 個地點）嘅讀音源自泛粵大典開放字表，由各地字表作者授權以 **CC BY-SA 4.0** 開放；由佢轉換出嚟嘅 mapping 亦以相同協議分享。各地字表作者同版本見 [NOTES.md](https://github.com/chunlaw/wing-font-generator/blob/main/python/mappings/jyutdict/NOTES.md)。",
    "ack.jyutdict.opendata":
      "泛粵大典開放字表（JyutdictOpenData），擴展粵拼同國際音標。CC BY-SA 4.0。",
    "ack.fonts.title": "字體",
    "ack.fonts.body":
      "Wing Font 所用嘅字體，全部都係 SIL Open Font License 1.1（OFL-1.1）授權。OFL 嘅原文同每隻字體嘅版權聲明、保留字體名稱（Reserved Font Name），統一收錄喺 wing-font-hub 嘅 LICENSES/ 目錄。下面係字體一覽，按用途分組。",
    "ack.fonts.notosanstc":
      "繁體中文漢字底字（變數字重）。SIL Open Font License 1.1。",
    "ack.fonts.notosanssc":
      "簡體中文漢字底字（變數字重），用於普通話拼音示範字體。SIL Open Font License 1.1。",
    "ack.fonts.notosanshk":
      "繁體中文（香港字形）漢字底字（變數字重），為廣東話示範字體嘅預設底字。SIL Open Font License 1.1。",
    "ack.fonts.notosansjp":
      "片仮名標注用字體（變數字重）。SIL Open Font License 1.1。",
    "ack.fonts.notosanskr":
      "韓文字體嘅字身，亦係諺文（한글）標注用字體（變數字重）。SIL Open Font License 1.1。",
    "ack.fonts.chironsung":
      "繁體中文宋體底字，內含 Regular 同 Italic。SIL Open Font License 1.1。",
    "ack.fonts.chironhei":
      "繁體中文黑體底字，內含 Regular 同 Bold。SIL Open Font License 1.1。",
    "ack.fonts.sourcehanserif":
      "由 Adobe 發布嘅泛 CJK 思源宋體。SIL Open Font License 1.1。",
    "ack.fonts.xiaolai":
      "簡體中文手寫風格底字（小米同 lxgw 整理嘅 Xiaolai SC）。SIL Open Font License 1.1。",
    "ack.fonts.huninn":
      "標注用字體，由 justfont 開源嘅 Huninn（粉圓）提供，完整支援台羅／白話字嘅聲調符號。SIL Open Font License 1.1。",
    "ack.fonts.notoserif":
      "拉丁字母標注（粵拼、Yale 等）所用嘅羅馬字字體。SIL Open Font License 1.1。",
    "ack.fonts.mplus1m":
      "日文 M+ 1m 等寬字體，配 Source Han Serif 用於普通話示範。SIL Open Font License 1.1。",
    "ack.fonts.mplusrounded":
      "日文 M+ Rounded 1c 圓體，配 Xiaolai SC 用於手寫風普通話示範。SIL Open Font License 1.1。",
    "ack.fonts.googlesansthai":
      "粵語讀音轉成泰文嘅標注用字體，由 IT Foundry／Cadson Demak 設計。SIL Open Font License 1.1。「Google Sans」係 Google LLC 嘅商標。",
    "ack.canto.title": "廣東話　字音資料",
    "ack.canto.typeduck": "粵拼（LSHK）字音資料。CC BY 4.0。",
    "ack.canto.cuhk": "香港中文大學「粵語審音配詞字庫」。",
    "ack.canto.kodensha": "粵語羅馬拼音轉換工具。",
    "ack.mandarin.title": "普通話／國語　字音資料",
    "ack.mandarin.body":
      "普通話（mandarin-cn）字音資料全部取自 mozillazg 採用 MIT 授權嘅開源資料，並非來自任何 OFL 字體項目；每字嘅預設讀音依照 Unicode Unihan 資料庫嘅 kMandarin 欄。新加坡同馬來西亞官方都採用普通話讀音標準，所以同 mandarin-cn 一致。台灣國語（mandarin-tw-toned／mandarin-tw-zhuyin）就完全取自台灣教育部《重編國語辭典修訂本》：每個字同詞嘅讀音、以至注音本身都跟辭典（例如 期 qí、垃圾 lè sè），資料取自 g0v moedict-data。將拼音直接造入字形、再按上下文自動切換多音字嘅做法，最早由 Mengshen 拼音字體（OFL-1.1）開創；Wing Font 並無使用佢嘅資料檔案，但謹此鳴謝佢嘅啟發。",
    "ack.mandarin.pinyindata": "普通話逐字讀音資料（MIT；源自 Unihan）。",
    "ack.mandarin.phrasepinyindata": "詞語讀音資料，用嚟做多音字上下文判斷（MIT）。",
    "ack.mandarin.unihan": "Unicode 漢字資料庫（Unihan）— 上游讀音資料。",
    "ack.mandarin.moedict": "台灣教育部《國語辭典》字音資料，用嚟做國語（mandarin-tw-toned／mandarin-tw-zhuyin）全部讀音同注音（g0v moedict-data；CC BY-ND 3.0 TW）。",
    "ack.thai.title": "泰文　字音資料",
    "ack.thai.body": "泰文詞語嘅羅馬拼音屬 Paiboon 系統，跟香港泰國文化協會（TCAHK）以廣東話教授泰文嘅課程教材，經 thai-ink 項目整理成拼讀規則同人手校對嘅詞彙表（約 900 個詞，一律優先）；其餘約 8.4 萬個常用詞取自 PyThaiNLP 嘅詞表，按同一套規則自動轉換，屬近似結果。",
    "ack.thai.tcahk": "泰文拼音方案同詞彙嘅來源：協會以廣東話教授泰文嘅課程教材。",
    "ack.thai.pythainlp": "泰文詞表同詞頻（Apache-2.0），用嚟擴充自動轉換嘅詞彙。",
    "ack.inuktitut.title": "因紐特文　字音資料",
    "ack.inuktitut.body": "因紐特文（Inuktitut）嘅讀音用 ICI 標準羅馬字，由 qaniujaaqpait 將音節文字轉換。詞表（約 2 萬條）根據 Nunavut 議會議事錄（Nunavut Hansard）嘅詞頻整理；原文 © Legislative Assembly of Nunavut，CC BY 4.0。唔喺詞表嘅長詞會按統計學出嚟嘅片段切開，未必等於真正嘅詞素。",
    "ack.inuktitut.hansard": "Nunavut 議會議事錄（CC BY 4.0），由加拿大國家研究委員會（NRC）對齊，經 OPUS 發佈；用嚟計詞頻。",
    "ack.inuktitut.qaniujaaqpait": "音節文字轉羅馬字工具（MIT），用嚟產生所有讀音。",
    "ack.license":
      "各項資料與字體均依其原有授權條款使用；如需轉載或再發佈，請先參閱各來源之授權。",
    "ack.cta.showcase": "睇睇成品字體",
    // Home
    "home.hero.title": "Wing Font",
    "home.hero.tagline":
      "Wing Font 是 {fonts} 款免費開源的標注字體，支援 {languages} 種語言：輸入純文字，每個字便自動顯示讀音，例如粵拼、拼音、注音、台羅，毋須 HTML 標記或外掛。Word、Pages、Canva、Adobe、瀏覽器直接可用，PowerPoint 配合增益集亦可。",
    "home.faq.title": "常見問題",
    "home.faq.q1": "Wing Font 是否免費？可以作商業用途嗎？",
    "home.faq.a1": "完全免費。字體以 SIL Open Font License 1.1 授權，可用於個人、教學及商業用途，包括印刷品、簡報和影片。唯一限制是不可單獨出售字體檔本身。",
    "home.faq.q2": "如何在 Word 使用 Wing Font？",
    "home.faq.a2": "先下載 TTF 檔並在電腦安裝字體，再在 Word 的字體選單選取，例如「Wing Sans Yue Jyutping」。之後直接輸入文字，讀音會自動顯示。",
    "home.faq.q3": "PowerPoint 可以用嗎？",
    "home.faq.a3": "可以，但要安裝免費的 [Wing Font PowerPoint 增益集](#platform-powerpoint)。PowerPoint 不會為中文套用字體內的讀音規則，增益集會把文字轉成 PowerPoint 能顯示的字元。",
    "home.faq.q4": "可以自製自己的標注字體嗎？",
    "home.faq.a4": "可以，有兩種方法。網上版：在「自製你的字體」頁面揀選底字、標注字體和讀音對照表，全部在瀏覽器內運算，毋須安裝或上傳檔案。命令列版：執行 pip install wing-font，再用 wing-font 指令批量生成，適合離線使用或整合到自己的工作流程。",
    "home.faq.q5": "想自行指定某個字的讀音，怎樣做？",
    "home.faq.a5": "有兩種方法。\n\n1. **揀選其他讀音**：在字後加數字，例如「行２」顯示第二個讀音，「行０」不顯示讀音。在 Word 要用全形數字。\n2. **自訂讀音**：在字後打全形「０」，再打全形拼音，例如「行０ｚａａ１」會在「行」顯示 zaa1。此功能適用於支援自訂標注的中文字體，例如粵拼、拼音、注音和台羅。\n\n發現讀音錯誤，亦歡迎在 GitHub 回報。",
    "home.faq.q6": "支援哪些語言和拼音方案？",
    "home.faq.a6": "目前有 {fonts} 款字體，涵蓋 {languages} 種語言：廣東話（粵拼、耶魯、劉錫祥、黃錫凌、廣州話拼音、千島、倉頡及空耳）、臺語（台羅、白話字、方音符號、台灣語假名）、潮州話、國語／普通話（拼音、注音）、日文、韓文、泰文、阿拉伯文、印地文和因紐特文。亦可用生成器自製其他方案。",
    "home.hero.sampleCaption":
      "上面是純 UTF-8 文字，標注由 Wing Font 即時渲染。",
    "home.hero.cta.generate": "自製你的字體",
    "home.hero.cta.showcase": "瀏覽現成字體",
    "home.platforms.title": "你常用的軟件全部支援",
    "home.platforms.body":
      "輸出標準 TTF / WOFF 字體檔，能在任何支援自訂字體的軟件中載入，無需特殊外掛或設定 — 連電子書閱讀器都用得上。",
    "home.platforms.free": "✓ 完全免費，無需註冊。",
    "home.platforms.learnMoreTitle": "在你的軟件上使用",
    "home.platforms.learnMoreSubtitle":
      "選擇你常用的軟件或作業系統，查看安裝與設定步驟。",
    "home.platforms.tabs.canva":
      "1. 開啟設計，點擊文字元素。\n2. 在字體選單按「**上載字體**」，選擇下載的 `.ttf` 檔案。\n3. 字體即時可用，毋須額外設定。\n\n*免費帳戶可能需升級至 Canva Pro 方能上載字體。*",
    "home.platforms.tabs.affinity":
      "1. 先在作業系統安裝字體（見 **Windows / macOS / Linux** 分頁）。\n2. 關閉並重新開啟 Affinity Designer / Photo / Publisher。\n3. 字體隨即出現在所有字體選單，毋須額外設定。",
    "home.platforms.tabs.adobe":
      "1. 先在作業系統安裝字體。\n2. 關閉並重新開啟 Adobe Illustrator / Photoshop / InDesign。\n3. 字體會以家族名稱出現在字體選單，毋須額外設定即可使用。",
    "home.platforms.tabs.word":
      "1. 先在作業系統安裝字體。\n2. 關閉並重啟 Word。\n3. 在「**常用 > 字體**」選單中找到字體，毋須額外設定。\n\n**手動切換多音字標注（Word 特別注意）**\n\n數字後綴採用 1-indexed：「字0」=純漢字無標注；「字1」=第 1 個（預設）讀音；「字N」=第 N 個讀音。\n\nWord 嘅文字渲染引擎（DirectWrite）會將半形數字同漢字切到唔同 shaping run，導致「字0」、「字1」、「字2」呢類 ASCII 數字標注規則喺 Word 入面唔會觸發。喺 Word 入面請改用以下任一方式：\n\n- **全形數字**「字０」、「字１」、「字２」、「字１０」等（推薦；同半形數字一樣係 1-indexed 十進位編碼，只係用全形字符）\n- **IME 友善寫法**「字丅零」（純漢字無標注）、「字丅一」（第 1 個讀音）、…、「字丅九」（第 9 個讀音）（用「丅」做切換鍵，啱中文輸入法用戶）\n\n兩種寫法都係用 OpenType `ccmp` 必定啟用功能，毋須喺 Word 設定任何字體選項，亦毋須開啟「字體連字」之類嘅 toggle。瀏覽器、macOS Pages／Keynote、Canva、Adobe 系列等其他工具三種寫法都用得，連半形「字1」「字2」都仲係照樣工作。",
    "home.platforms.tabs.powerpoint":
      "PowerPoint 不會為中文套用 OpenType 替換（GSUB），所以「行２」這類寫法和詞語讀音在 PowerPoint 裡不會生效。請改用 **Wing Font PowerPoint 增益集**，它會把文字轉換成 PowerPoint 也能顯示的字元。\n\n**安裝增益集**\n\n先在作業系統安裝字體，然後下載 [manifest.xml](https://wing-font-ppt.chunlaw.io/manifest.xml \"download\")，再按你的平台安裝。\n\n**Mac**\n\n把 `manifest.xml` 複製到 `~/Library/Containers/com.microsoft.Powerpoint/Data/Documents/wef/`，然後重啟 PowerPoint。\n\n**Windows**\n\nOffice 只接受從「網路路徑」載入增益集，所以要先把存放 manifest 的資料夾設為共用。資料夾裡只有這一個設定檔，不會上載任何東西。\n\n1. 開一個新資料夾（例如 `C:\\WingFontAddin`），把 `manifest.xml` 放進去。\n2. 右鍵點擊資料夾 >「**內容**」>「**共用**」分頁 >「**共用…**」> 選自己的帳戶 >「**共用**」。\n3. 回到「共用」分頁，抄下「**網路路徑**」那一行（例如 `\\\\DESKTOP-AB12\\WingFontAddin`）。\n4. 開啟 PowerPoint：「**檔案 > 選項 > 信任中心 > 信任中心設定 > 受信任的增益集目錄**」。\n5. 在「**目錄 URL**」貼上剛抄下的網路路徑，按「**新增目錄**」。\n6. 在清單中勾選「**在功能表中顯示**」，按「**確定**」。\n7. 關閉所有 PowerPoint 視窗，再重新開啟。\n8. 「**常用 > 增益集 > 進階**」（舊版是「**插入 > 我的增益集**」）>「**共用資料夾**」分頁 > 選 **Wing Font** >「**新增**」。\n\n**Windows 安裝不到？**\n\n- **提示需要 `https://`**：貼上的是本機路徑（`C:\\…`），請改用第 3 步那個以 `\\\\` 開頭的網路路徑。\n- **看不到「共用資料夾」分頁**：未勾選「在功能表中顯示」，或 PowerPoint 未完全重啟。\n- **「信任中心」的選項是灰色**：電腦由機構管理，請找 IT 用下面「Microsoft 365 機構」的方法安裝。\n- **改過電腦名稱**：網路路徑已改變，請在信任中心刪除舊目錄再重新加入。\n\n**Microsoft 365 機構**\n\n由管理員在「**系統管理中心 > 設定 > 整合式應用程式 > 上傳自訂應用程式**」上傳 `manifest.xml`。\n\n安裝後「**常用**」分頁會出現 **Wing Font** 按鈕，按下打開工作窗格。\n\n**使用增益集**\n\n1. 選取文字（或整個文字方塊），按 **轉換選取範圍**。\n2. 選取幾個字或把游標放在字旁，窗格會逐字列出可選讀音，按一下即可切換。\n3. **還原** 會移除選取範圍內的讀音標記，回復純漢字。\n\n增益集用自己下載的字體副本轉換，而 PowerPoint 用你電腦上安裝的字體顯示，兩者必須是同一版本。窗格會顯示字體的版本字串，可與「字體簿」或 Windows 字體內容比對；不一致時可在窗格中直接選取已安裝的字體檔。",
    "home.platforms.tabs.iwork":
      "1. 先用 macOS **字體簿**安裝字體（見 **macOS** 分頁）。\n2. 開啟 Pages 或 Keynote，字體會以家族名稱出現在「**格式 > 字體**」選單，毋須額外設定即可使用。",
    "home.platforms.tabs.web":
      "1. 將下載的 `.woff` 與 `.ttf` 上傳至你的伺服器（或任何 CSS 能存取的位置）。\n2. 在 CSS 中加入 `@font-face` 宣告（生成器 Step 6 對話框提供可複製的範本）。\n3. 套用字體：`font-family: '你的字體家族名稱'`。\n\n*Chrome、Firefox、Safari 均自動支援，毋須額外設定。*",
    "home.platforms.tabs.windows":
      "1. 右鍵點擊 `.ttf` 檔案，選擇「**安裝**」（或「為所有使用者安裝」以全系統可用）。\n2. 或拖曳 `.ttf` 至「**設定 > 個人化 > 字體**」。\n3. **重啟已開啟的應用程式**，否則它們無法載入新字體。",
    "home.platforms.tabs.macos":
      "1. 雙擊 `.ttf` 檔案——「**字體簿（Font Book）**」會自動開啟。\n2. 在字體簿預覽視窗中點擊「**安裝字體**」。\n3. 字體隨即可供所有應用程式使用，毋須重啟系統。",
    "home.platforms.tabs.linux":
      "1. 將 `.ttf` 複製至 `~/.fonts/`（單一使用者）或 `/usr/share/fonts/truetype/`（全系統）。\n2. 執行 `fc-cache -f` 更新字體快取。\n3. **重啟**需要使用此字體的 GUI 應用程式。",
    "home.platforms.tabs.ereader":
      "電子書閱讀器只要文字渲染管線支援 OpenType GSUB `ccmp` 都能用得上。以下三款已確認可行；其他款式建議自行試用。\n\n**Kindle**（Paperwhite 4 或以後、Oasis、Scribe；近兩年韌體）\n1. 用 Calibre 開啟 EPUB／AZW3，於「**字體**」設定中嵌入 Wing Font。\n2. 透過 USB 或「**Send to Kindle**」電郵服務傳送至裝置。\n3. 自訂字體自動套用，標注隨原文一同顯示。\n\n**Kobo**（Clara、Libra、Sage、Elipsa、Forma；近期韌體）\n1. 用 USB 接駁 Kobo，於根目錄建立 `.kobo/fonts/` 資料夾（若無）。\n2. 將 `.ttf` 拖入 `.kobo/fonts/`。\n3. 退出 USB 後到「**設定 → 閱讀設定 → 字體**」選 Wing Font。\n\n**Boox / 其他 Android 電子書**（Onyx Boox、Meebook、Likebook 等）\n1. 用任何支援自訂字體嘅閱讀器 App（**Moon+ Reader**、**KOReader** 等）。\n2. 將 `.ttf` 複製至閱讀器 App 嘅字體資料夾，或裝至 Android 系統字體。\n3. 於 App 設定中套用。\n\n*PocketBook、Tolino 等同樣使用 HarfBuzz 渲染嘅閱讀器理論上可行，惟未經實機驗證；reMarkable 主要為 PDF 閱讀器，字體支援有限。*",
    "home.what.title": "這是甚麼",
    "home.what.body":
      "Wing Font 是一套字體生成工具。輸入兩個 TTF（一個底字、一個標注字）加上字符對應 CSV，便會輸出一個全新的 OpenType 字體 — 每個底字字形都直接刻上標注，可作粵拼、耶魯、倉頡等任何標注用途。輸出的字體可用於網頁、Word、Telegram、Email 等任何支援自訂字體的地方。",
    "home.who.title": "適合誰使用",
    "home.who.body":
      "- **少數族裔學生**：會寫中文但不會讀？每個字都附有讀音，可以自己讀出來。\n- **老師**：直接在 Word、PowerPoint 製作附讀音的工作紙和簡報，毋須逐字加注音。\n- **自學者**：學廣東話、台語、國語、日文、泰文，看著讀音跟著讀。\n- **未學粵拼？** 可先用泰文、片假名等熟悉的文字標注讀音（空耳），第一天就開口說。",
    "home.how.title": "如何運作",
    "home.how.body":
      "整套字體生成流程已通過 Pyodide 編譯為 WebAssembly，直接在你的瀏覽器執行。毋須安裝 Python，毋須上傳檔案到伺服器，毋須付費，所有資料留在本機。",
    "home.features.title": "功能特色",
    "home.features.f1.title": "純文字就有標注",
    "home.features.f1.body":
      "標注直接刻入字形本身，無需 HTML <ruby> 標記。複製字到任何位置都會帶住標注一齊出現。",
    "home.features.f2.title": "字詞自動切換",
    "home.features.f2.body":
      "「銀行 / 行人」中的「行」會自動切換不同讀音，源自 OpenType 的 ccmp 字體上下文替換規則。",
    "home.features.f3.title": "手動選擇變體",
    "home.features.f3.body":
      "字體用 1-indexed 數字後綴，方便糾正自動判斷：\n\n- 「字0」→ 純漢字，唔顯示任何標注\n- 「字1」→ 第 1 個讀音（即預設讀音，等同直接打「字」）\n- 「字2」→ 第 2 個讀音\n- 「字10」→ 第 10 個讀音（讀音超過九個就用兩位數字）\n\n**喺 Microsoft Word**：半形 ASCII 數字會被 DirectWrite 文字引擎切到另一個 shaping run，跨唔到邊界；請改用全形數字「字０」、「字１」、「字２」（或 IME 友善嘅「字丅零」、「字丅一」、「字丅二」），全形屬東亞寬度，會留喺漢字嘅 shaping run 入面，效果一樣。",
    "home.features.f4.title": "完全本機運算",
    "home.features.f4.body":
      "你的字體與對應表全程不會離開瀏覽器，所有處理皆在本機進行。",
    "home.features.f5.title": "自訂標注",
    "home.features.f5.body":
      "生成字體時喺步驟 3 加入「自訂標注」清單，用家就可以為任何字自行指定讀音：喺字後面打全形「０」清除原有標注，再打全形拼音，例如「行０ｚａａ１」會喺「行」上面顯示 zaa1。內置粵拼、漢語拼音、注音、台羅清單，亦可上載自己嘅 CSV。暫時只支援中文（漢字）底字。",
    // Showcase
    "showcase.tryIt": "隨便試 (Try it!!)",
    "common.toFullWidth": "半形轉全形",
    "showcase.share": "分享連結",
    "showcase.shareCopied": "已複製連結到剪貼簿",
    "showcase.shareFailed": "未能複製，請手動複製網址列",
    "showcase.refreshFonts": "重新載入字體",
    "showcase.upload": "上載字體",
    "showcase.uploadAdded": "已加入 {name}",
    "showcase.uploadBadFormat":
      "唔識讀呢個檔案格式（要 .ttf / .otf / .woff / .woff2）",
    "showcase.uploadTooLarge": "檔案太大（上限 100 MB）",
    "showcase.uploadReadFailed": "讀取檔案失敗",
    "showcase.emptyHint": "揀個字體開始對比吧。",
    "showcase.allFonts": "全部字體",
    "specimen.reportError":
      "發現標注有錯？歡迎[喺 GitHub 報告](https://github.com/chunlaw/wing-font-generator/issues/new?title=Annotation%20error%20in%20{name})",
    "showcase.userFonts.zh": "自家字體",
    "showcase.userFonts.en": "Your fonts",
    "picker.dialect": "方言／類別",
    "picker.font": "字體",
    "picker.noOptions": "搵唔到",
    "picker.addAriaLabel": "加入字體到比較",
    "specimen.editorAriaLabel": "字體試寫區",
    "specimen.about.title": "關於呢隻字體",
    "specimen.about.summary": "{name} 係一隻免費嘅{dialect}標注字體：每個字都印住讀音，直接打字就睇到，唔使另外加 ruby。字身用 {base}，標注用 {annotation}。",
    "specimen.about.language": "語言",
    "specimen.about.scheme": "標注",
    "specimen.about.base": "字身",
    "specimen.about.annotation": "標注字體",
    "specimen.about.mapping": "讀音對照表",
    "specimen.about.license": "授權",
    "specimen.about.siblings": "同一標注嘅其他字款",
    "step1.recentFonts.title": "近期字體",
    "step1.recentFonts.pin": "釘住",
    "step1.recentFonts.unpin": "解除釘住",
    "step1.recentFonts.pinCap": "最多釘 4 個 — 先取消其中一個",
    "step1.recentFonts.remove": "移除",
    "step1.recentFonts.clearAll": "全部清除",
    "step1.recentFonts.clearConfirm":
      "確定清除所有未釘住嘅近期字體？已釘住嘅會保留。",
    "step1.recentFonts.redownloadTtf": "下載 .ttf",
    "step1.recentFonts.redownloadWoff": "下載 .woff",
    "step1.recentFonts.justNow": "剛剛",
    "step1.recentFonts.minutesAgo": "{n} 分鐘前",
    "step1.recentFonts.hoursAgo": "{n} 小時前",
    "step1.recentFonts.daysAgo": "{n} 日前",
    "step1.recentFonts.viewSpecimen": "查看示範",
    "step4.family.collisionHint":
      "你嘅近期生成裡面已經有同名嘅字體。如果你打算將兩個一齊安裝到電腦或者 Word，建議改個唔同名字避免衝突。",
    "step4.family.tooLong":
      "{n} / {max} 字 — 太長。Windows 字體登記簿會將超過 {max} 字嘅家族名靜默截斷，導致 Word 將粵語 HKSCS 字（啲、嘅、嗰、咗、噉、嚟、唔、攞）轉去用 Microsoft 正黑體渲染。請縮短到 {max} 字以內。",
    "displayOptions.toggle": "顯示選項",
    "displayOptions.fontSize": "字體大小",
    "displayOptions.letterSpacing": "字距",
    "displayOptions.reset": "還原預設",
    // About
    "about.hero.title": "了解 Wing Font",
    "about.hero.tagline":
      "為甚麼這個工具存在，誰在用，怎樣一齊參與。",
    "about.origin.title": "緣起",
    "about.origin.body":
      "中文字可以加語言學會拼音，可以用反切，會唔會可以用平假名添？推而廣之，圍頭話、潮州話、台語、福建話、上海話都可以做埋。我們已經做到 WOFF 字體畀網頁使用 —— 普羅大眾只需要用瀏覽器打開 IT 友做的網站，就睇到。睇歌詞可以跟著唱，睇詩可以一齊讀；教倉頡打字、教移民港孩，亦方便啲啲。",
    "about.opensource.title": "點解免費又開源？",
    "about.opensource.body":
      "若我能說萬國的方言，但時間有限 —— 一齊參與，一齊為語言為文字努力，社會一定會更好。開源亦讓設計師可以用自己鍾意的字體合成屬於自己的版本：很多字體本身有版權，我們無辦法拎來合成畀大家用，但你可以自己搞，開開心心。同一套生成流水線亦以 [Python 命令列工具](https://github.com/chunlaw/wing-font-generator/tree/main/python#readme) 形式發佈，方便批量生成、整合自己嘅工作流，或者喺完全離線環境下運行。",
    "about.dialects.title": "唔止廣東話",
    "about.dialects.body":
      "Wing Font 由廣東話開始，而家已經支援臺語、潮州話、國語／普通話，仲有日文振假名、韓文、泰文、阿拉伯文、印地文同因紐特文。每種語言都可以揀唔同嘅標注方案，例如臺語有台羅、白話字同各地腔口。全部字體可以喺字體陳列館睇到，亦可以喺製作頁揀一個方案，自己整一套。歡迎更多語言加入。",
    "about.contribute.title": "一齊參與",
    "about.contribute.intro":
      "Wing Font 永遠不會完美，亦永遠歡迎更多人手。下面係幾條最缺人嘅路。",
    "about.contribute.code.title": "寫程式",
    "about.contribute.code.body":
      "無任歡迎。識寫 code 嘅你，相信會自己搵到 GitHub 連結。",
    "about.contribute.design.title": "設計",
    "about.contribute.design.body":
      "現時拼音擺位未必好突出。歡迎加入 Telegram 群組，傾下應該用咩字體、比例又應該係點。",
    "about.contribute.data.title": "詞庫",
    "about.contribute.data.body":
      "拼音對應表係本項目最容易出錯嘅部分 —— 資料嚟自唔同上游來源，加上 AI 輔助處理，難免有錯漏。如果你係母語使用者，發現有字讀錯、有變體漏咗，或者多字詞嘅切分唔啱，最簡單嘅做法係[喺 GitHub 提 issue](https://github.com/chunlaw/wing-font-generator/issues) 或者加入 [Telegram 群組](https://t.me/wingfont) 直接話我哋知。",
    "about.support.title": "想表達支持？",
    "about.support.body":
      "多謝先。話說我都有做巴士 app —— 不妨試埋 [hkbus.app](https://hkbus.app)。喺 [GitHub Sponsors](https://github.com/sponsors/chunlaw) 撐我一啲都好歡迎。",
    "about.cta.generate": "開始自製字體",
    "about.cta.showcase": "瀏覽現成字體",
    "about.cta.telegram": "加入 Telegram 群",
    "about.cta.github": "去 GitHub",
    // Generate
    "generate.title": "自製標注字體",
    "generate.runtime.ready": "字體引擎已就緒。首次生成需要 30 至 120 秒。",
    "generate.runtime.loading": "字體引擎載入中：",
    "generate.button.generate": "開始生成",
    "generate.button.generating": "生成中…",
    "generate.button.next": "下一步",
    "generate.button.back": "上一步",
    "generate.button.regenerate": "重新生成",
    "generate.error.prefix": "錯誤：",
    "generate.step1.label": "選擇字體",
    "generate.step2.label": "字符對應",
    "generate.step3.label": "自訂標注",
    "generate.step4.label": "參數設定",
    "generate.step5.label": "生成字體",
    "generate.step6.label": "預覽與下載",
    "step3.title": "步驟 3：自訂標注（選用）",
    "step3.description": "加入一份「手動標注」清單（--diy-annotations），讓字體使用者可以為任何字自行指定讀音：在字後面先打全形 ０ 清除原有標注，再打全形拼音，例如「行０ｚａａ１」會在「行」上顯示 zaa1。暫時只支援中文（漢字）底字。不需要的話可以略過此步驟。",
    "step3.preset": "預設清單",
    "step3.none": "不使用",
    "step3.custom": "自訂檔案",
    "step3.upload": "載入 CSV",
    "step3.clear": "移除",
    "step3.loaded": "已載入 {name}：共 {count} 個標注",
    "step3.example": "例：輸入「{input}」→ 顯示 {anno}",
    "step3.needsOptimize": "自訂標注需要開啟「最佳化」（-opt），否則字體可能超出 65,535 個字形的上限。請在參數設定中開啟。",
    "step3.format": "CSV 格式：每行「輸入,標注」，例如 ｚａａ１,zaa1。輸入須為全形英數字；只填一欄時會自動轉成全形作為輸入。只會套用在完整生成，即時預覽不包括自訂標注。",
    // Step 1
    "step1.title": "步驟 1：選擇字體",
    "step1.description":
      "上載兩個 TTF：底字（漢字部分）和標注字，或從下拉選單揀預設字體。",
    "step1.base.label": "底字（漢字）",
    "step1.base.hint": "通常為宋體或楷書",
    "step1.anno.label": "標注字",
    "step1.anno.hint": "拉丁字母用 Noto Serif；中文標注（如倉頡）用宋體或黑體",
    "step1.upload": "上載 TTF",
    "step1.useDefault": "使用預設",
    "step1.presetLabel": "預設字體",
    "step1.variableAxes": "可變字體軸",
    "step1.preview.title": "字形預覽",
    "step1.preview.hint": "字體加載後，下面會顯示樣本字形",
    "step1.preview.notLoaded": "（未加載字體）",
    "step1.parseError": "無法解析字體：",
    // Step 2
    "step2.title": "步驟 2：字符對應表",
    "step2.description":
      "由 CSV 載入你的字符對應，亦可直接搜尋、新增、編輯或刪除。",
    "step2.import.button": "載入 CSV",
    "step2.import.useDefault": "使用預設 (canto-lshk)",
    "step2.import.preset": "預設字詞配對",
    "step2.import.presetCustom": "自訂",
    "step2.import.presetCategory": "分類",
    "step2.import.presetChoose": "選擇方案…",
    "step2.export.button": "匯出 CSV",
    "step2.clear.button": "全部清除",
    "step2.count": "{count} 個對應",
    "step2.search.placeholder": "搜尋字或標注…",
    "step2.add.button": "新增一行",
    "step2.add.chars": "漢字（如「行」或「銀行」）",
    "step2.add.annos": "標注（如「hong4」、「ngan4 hong4」、「一弓十山」）",
    "step2.add.weight": "權重",
    "step2.add.weightHint":
      "留空即為 1。較大數值代表此讀音優先：影響預設讀音、變體截斷及字詞優先級。",
    "step2.add.commit": "加入",
    "step2.col.chars": "漢字",
    "step2.col.annos": "標注",
    "step2.col.weight": "權重",
    "step2.col.actions": "",
    "step2.empty": "尚未加載任何對應。按上方按鈕載入 CSV 或新增。",
    "step2.coverage.baseOk": "底字字體 ✓ 已涵蓋全部 {total} 個字元",
    "step2.coverage.baseMissing":
      "底字字體 ⚠ 缺少 {missing}/{total} 個字元（不在字體 cmap 內）",
    "step2.coverage.annoOk": "標注字體 ✓ 已涵蓋全部 {total} 個字元",
    "step2.coverage.annoMissing":
      "標注字體 ⚠ 缺少 {missing}/{total} 個字元（不在字體 cmap 內）",
    "step2.coverage.show": "顯示缺失字元",
    "step2.coverage.hide": "隱藏",
    "step2.coverage.baseLabel": "底字字體缺少的字元：",
    "step2.coverage.annoLabel": "標注字體缺少的字元：",
    "step2.coverage.andMore": "還有 {n} 個未顯示",
    "step2.confirmDelete": "確定要刪除嗎？",
    // Step 4
    "step4.title": "步驟 4：參數設定",
    "step4.description": "微調字形位置、大小與輸出選項。",
    "step4.family": "字體名稱",
    "step4.familyHint": "會寫入字體的 name 表",
    "step4.advancedSectionLabel": "進階",
    "step4.triggerChar.label": "標注切換字元",
    "step4.triggerChar.hint":
      "用「字 + 此字元 + 零/一/二/…」手動切換多音字標注（例：「行丅零」=純漢字無標注；「行丅一」=第 1 個讀音；「行丅二」=第 2 個讀音）。預設「丅」（U+4E05）較為罕用、不易與正文衝突；可改成你的輸入法容易打到的字（如「々」「〇」）。除咗呢個 IME 友善寫法之外，字體亦同時生成半形數字（「字0」、「字1」、「字2」） 同全形數字（「字０」、「字１」、「字２」）兩條 1-indexed 路徑，三種寫法都會生成。**Microsoft Word 特別注意**：DirectWrite 會將半形數字切到唔同 shaping run，「字1」、「字2」喺 Word 唔會觸發；請改用全形數字「字１」、「字２」或 IME 友善嘅「字丅一」、「字丅二」。",
    "step4.triggerChar.hintDisabled":
      "已停用「丅 + 中文數字」標注路徑。仲可以用半形數字（「字0」=純漢字、「字1」=第 1 個讀音、「字N」=第 N 個讀音）或全形數字（「字０」、「字１」、「字N」）兩條 1-indexed 後綴路徑切換多音字。Word 用戶請用全形數字（半形喺 Word 入面唔會觸發）。",
    "step4.outAscent.label": "輸出字體上緣（字單位）",
    "step4.outAscent.hint":
      "留空＝自動（auto）：依最高嘅組合字墨水自動撐高 hhea.ascent 同 OS/2.usWinAscent，確保標注頂唔會俾 Word / Pages / Canva 等程式裁切，唔使自己估數值。sTypoAscender 維持不變，行距照舊。淨係想指定固定上緣（停用自動，例如想行距鬆啲）先至填數字。",
    "step4.cli.sectionLabel": "對應 CLI 指令",
    "step4.cli.helperText":
      "Clone wing-font-generator 後，可以喺 python/ 入面執行呢條指令本機重現同一個 build。檔案路徑用咗 repo 內嘅版面（input_fonts/、mappings/），自備字體嘅話請替換成你本機嘅實際路徑。",
    "step4.cli.copyTooltip": "複製指令",
    "step4.cli.copiedTooltip": "已複製！",
    "step4.cli.copyAriaLabel": "複製 CLI 指令",
    "step4.baseScale": "底字縮放比",
    "step4.annoScale": "標注縮放比",
    "step4.annoSpacing": "標注字距（em 比例，正值放寬、負值收緊）",
    "step4.yOffset": "標注垂直位置（em 比例）",
    "step4.invert": "倒置：標注在下、底字在上",
    "step4.optimize": "壓縮輸出（移除未使用字形）",
    "step4.preview.title": "即時預覽",
    "step4.preview.description":
      "改參數後會自動重新生成，無需手動觸發。每次約 10–20 秒，視乎字體大小與對應表規模而定。",
    "step4.preview.updating": "更新中…",
    "step4.preview.firstRun": "首次生成樣本中…",
    "step4.preview.idle": "等待生成…",
    "step4.preview.sampledLabel": "樣本字詞",
    "step4.preview.customLabel": "預覽文字",
    "step4.preview.notReady": "請先載入字體同至少一條字詞配對。",
    "step4.preview.showGuides": "顯示字體輔助線（基準線、上下緣等）",
    "step4.previewText.label": "預覽文字",
    "step4.previewText.placeholder": "留空 = 自動揀字詞",
    "step4.previewText.helper": "輸入想預覽嘅文字，會根據對應嘅字詞配對顯示。",
    // Step 5
    "step5.title": "步驟 5：生成字體",
    "step5.description": "按「開始生成」啟動。下方會即時顯示處理進度與每個步驟的詳細記錄。",
    "step5.empty": "尚未執行。請按下方按鈕開始生成。",
    "step5.run.idle": "開始生成",
    "step5.run.running": "生成中",
    "step5.copy": "複製記錄",
    "step5.copied": "已複製",
    // Step 6
    "step6.title": "步驟 6：預覽與下載",
    "step6.description":
      "生成完成的字體已自動載入到下方輸入框，可即場輸入字符試效果。",
    "step6.noResult": "尚未有生成結果。請完成步驟 5。",
    "step6.sampleText":
      "你好世界 — 試試輸入「銀行」、「行家」、「行0」（純漢字無標注）、「行1」（第 1 個讀音，等同直接打「行」）、「行2」（第 2 個讀音）、「行１」「行２」（全形數字，Word 適用）、「行丅一」、「畫畫」",
    "step6.download.ttf": "下載 TTF",
    "step6.download.woff": "下載 WOFF",
    "step6.cssSnippet.title": "在 CSS 中使用",
    "step6.cssSnippet.button": "嵌入網站",
    "step6.cssSnippet.copy": "複製程式碼",
    "step6.cssSnippet.copied": "已複製",
    "step6.cssSnippet.hint":
      "將下載的 `.woff` 與 `.ttf` 放在與 CSS **同目錄**；若放在其他位置，請相應更新 `url()` 內的路徑。",
    "step6.cssSnippet.close": "關閉",
    "step6.cssSnippet.designAppTitle": "於設計工具中使用",
    "step6.cssSnippet.designAppHint":
      "字體的詞語對應、1-indexed 半形數字（「字0」=純漢字、「字1」=第 1 個讀音、「字N」=第 N 個讀音）、全形數字（「字０」、「字１」、「字N」）以及「字丅零/一/二/…」等多種變體切換寫法，全部基於 OpenType `ccmp` 必定啟用功能，**無需任何設定**即可運作。**Canva、InDesign、Pages、Keynote、Adobe 系列**全部三種寫法都用得。\n\n**Microsoft Word 特別注意**：半形數字寫法（「字1」、「字2」）會被 DirectWrite 切到唔同 shaping run，喺 Word 入面唔會觸發；請改用全形數字（「字１」、「字２」）或「字丅一」、「字丅二」呢類 IME 友善寫法。詞語自動切換（如「銀行 / 行人」）唔受影響，喺 Word 入面正常運作。",
  },
  en: {
    // Header
    "header.title": "Wing Font",
    "header.cta.generate": "Make Your Font",
    "header.cta.showcase": "Showcase",
    "header.cta.notes": "Notes",
    "header.cta.learnMore": "Learn More",
    "notes.title": "Language notes",
    "notes.subtitle": "How each language's annotations are built — schemes, sources, and limitations.",
    "notes.help.text": "These annotations are community-maintained. Spotted a wrong reading, or want to help with a language you know?",
    "notes.help.link": "Help improve",
    "notes.contact.text": "Native speaker, learner, language enthusiast, or just curious — anyone who'd like to help correct or extend the readings is welcome. No expertise required, just get in touch.",
    "notes.contact.link": "Join the Telegram group",
    "header.cta.sponsor": "Sponsor",
    "header.lang.toggle": "Switch language",
    "header.theme.toggle": "Switch theme",
    // Mobile drawer
    "drawer.more": "More links",
    "drawer.social": "Social",
    "drawer.close": "Close",
    // Footer
    "footer.license": "MIT License (free & open source)",
    "footer.about.title": "About Wing Font",
    "footer.about.body":
      "Wing Font is an open-source tool for generating annotation fonts — Cantonese romanization, Cangjie input codes, or any custom scheme. Everything runs in your browser; no files leave your machine.",
    "footer.links.title": "Links",
    "footer.links.generate": "Make your font",
    "footer.links.showcase": "Showcase",
    "footer.links.source": "Source (GitHub)",
    "footer.links.credits": "Acknowledgements",
    "footer.links.cli": "Command-line version",
    "footer.links.reportError": "Report an annotation error",
    "footer.links.terms": "Terms",
    "footer.links.privacy": "Privacy",
    "footer.credit": "Designed and built by chunlaw",
    "legal.terms.title": "Terms & Conditions",
    "legal.privacy.title": "Privacy Policy",
    "legal.effectiveDate": "Effective date: {date}",
    "meta.home.title": "Wing Font — Free Jyutping Font, Pinyin & Zhuyin Fonts",
    "meta.home.description":
      "Free, open-source fonts with the reading built into every glyph — a Jyutping and Cantonese pronunciation font to learn Cantonese, plus Pinyin, Zhuyin, Tâi-lô and more for Mandarin, Taiwanese, Japanese, Thai, Arabic and beyond. Just type in Word, Pages, Canva or a browser; PowerPoint via the free add-in.",
    "meta.showcase.title": "All Fonts: Jyutping, Yale, Pinyin, Zhuyin, Tâi-lô | Wing Font",
    "meta.showcase.description":
      "Browse and download every pre-built Wing Font — Jyutping, Yale, Pinyin, Zhuyin, Tâi-lô, Peng'im, furigana, Thai, Arabic and more. Free, SIL OFL 1.1.",
    "meta.specimen.title": "{name} — Free {scheme} Font for {dialect} | Wing Font",
    "meta.specimen.description":
      "{name}: a free {dialect} font with the reading built into every character's glyph. Generated by Wing Font from open-source base + annotation fonts. Preview live and download TTF or WOFF2 — open-source, SIL OFL 1.1 licensed.",
    "meta.generate.title": "Make Your Own Jyutping or Pinyin Font | Wing Font",
    "meta.generate.description":
      "Pick a base font, a reading table and parameters — generate your own annotation font in your browser. No install, no signup.",
    "meta.about.title": "About | Wing Font",
    "meta.about.description":
      "Wing Font is a free, open-source project that bakes readings — Jyutping, Pinyin, Tâi-lô and more — directly into fonts for Chinese languages, Japanese, Thai, Arabic and beyond.",
    "meta.credits.title": "Acknowledgements | Wing Font",
    "meta.credits.description":
      "Open-source data and fonts that Wing Font is built on — Noto Sans, ChironSung, Xiaolai, Huninn, TypeDuck, mozillazg pinyin-data, and more.",
    "meta.terms.title": "Terms & Conditions | Wing Font",
    "meta.terms.description":
      "Terms of use for Wing Font — a free, open-source tool for generating annotation fonts.",
    "meta.privacy.title": "Privacy Policy | Wing Font",
    "meta.privacy.description":
      "Wing Font's privacy policy — all font generation runs in your browser. No accounts, no tracking, no third-party analytics.",
    // Acknowledgements page
    "ack.hero.title": "Acknowledgements",
    "ack.hero.tagline":
      "Wing Font stands on the shoulders of open-source data and type.",
    "ack.intro":
      "These open dictionaries and fonts make Wing Font's dialect annotations possible. Thank you to everyone who shared their work.",
    "ack.dataQuality.title": "Sources & accuracy",
    "ack.dataQuality.body":
      "Wing Font is a personal open-source project. The author is not a trained linguist. Every romanization table shipped with the pre-built fonts originates from one of the upstream open-source sources credited below — but those sources are heterogeneous in format, vocabulary, and tone-mark convention, so the data has been **normalised, deduplicated, and disambiguated using a mix of hand editing, regex, and AI-assisted tooling** (LLMs for cleanup; programmatic transformation for tone-mark and segmentation conversions; generated fallback readings where coverage gaps existed).\n\nThis means **errors are likely** — wrong default readings for polyphonic characters, missing dialect-specific variants, occasional mis-segmented multi-character entries, edge cases around tone sandhi.\n\nNative speakers, linguists, and curious readers who spot a mistake are warmly invited to **[file a GitHub issue](https://github.com/chunlaw/wing-font-generator/issues) or join the [Telegram group](https://t.me/wingfont)** — fixes ship in the next CI build.",
    "ack.prior.title": "Prior art",
    "ack.prior.body":
      "Building pronunciation annotations into a Chinese font, and using OpenType to pick polyphone readings from context, did not start with Wing Font. Wing Font takes the same approach.",
    "ack.prior.mengshen":
      "A Chinese font with built-in Hanyu Pinyin, first released in July 2019. Since v1.0 (November 2020) it picks polyphone readings from context with OpenType GSUB (rclt).",
    "ack.taigi.title": "Taiwanese / Southern Min — reading data",
    "ack.taigi.body":
      "The standard (優勢腔) readings and the nine accent (腔) variants come from the MOE 臺灣台語常用詞辭典 (sutian / kautian.ods, CC BY-ND 3.0 TW). Tâi-lô and POJ are taken straight from the dictionary; TLPA and 閩拼 are derived from Tâi-lô. Multi-character words carry one syllable per character so they drive 多音字 disambiguation.",
    "ack.taigi.sutian":
      "MOE 臺灣台語常用詞辭典 (sutian / kautian.ods) — the authoritative source for standard character readings and the per-accent 語音差異 table. Licence: CC BY-ND 3.0 Taiwan.",
    "ack.taigi.chhoetaigi":
      "ChhoeTaigi open database — the faithful conversion of the MOE dictionary whose KipUnicode (Tâi-lô) / PojUnicode (POJ) columns Wing Font actually consumes.",
    "ack.taigi.taigivs":
      "Transcription data for 方音符號 (Taiwanese Phonetic Symbols) and 台灣語假名 (Taiwanese kana) (Apache-2.0); readings sourced from the MOE Taiwanese dictionary.",
    "ack.teochew.title": "Teochew — reading data",
    "ack.teochew.body":
      "The Teochew character and word readings (Geng'dang Pêng'im) come from the open learn-teochew project, then converted into Peng'im / Tie-lo / Pe̍h-ūe-jī and other schemes with the parsetc parser.",
    "ack.teochew.learnteochew":
      "The Teochew character / word reading dictionary (teochew_scrape.json, Geng'dang Pêng'im) — also the source of the home-page sample line 「家己个歌，家己唱；家己个字，家己揀。」.",
    "ack.teochew.parsetc":
      "Teochew romanization parser and converter — turns the Peng'im readings into Tie-lo, Pe̍h-ūe-jī, Dieghv, Gaginang and Sinwenz.",
    "ack.jyutdict.title": "Yue (regional) — reading data",
    "ack.jyutdict.body":
      "The regional Yue fonts (31 locations, including Taishan, Jiangmen, Nanning and Zhanjiang) take their readings from the Jyutdict (泛粵大典) open character tables, released under **CC BY-SA 4.0** with each table author's permission; the mappings converted from them are shared under the same licence. Table authors and versions per location: [NOTES.md](https://github.com/chunlaw/wing-font-generator/blob/main/python/mappings/jyutdict/NOTES.md).",
    "ack.jyutdict.opendata":
      "Jyutdict open character tables (JyutdictOpenData), in Extended Jyutping and IPA. CC BY-SA 4.0.",
    "ack.fonts.title": "Fonts",
    "ack.fonts.body":
      "Every TTF Wing Font ships with is licensed under the SIL Open Font License 1.1 (OFL-1.1). The canonical OFL text and each font's copyright statement + Reserved Font Name are bundled together in the wing-font-hub repo's LICENSES/ folder. The list below groups fonts by role.",
    "ack.fonts.notosanstc":
      "Traditional-Chinese CJK base font, variable weight. SIL Open Font License 1.1.",
    "ack.fonts.notosanssc":
      "Simplified-Chinese CJK base font, variable weight — pairs with the Mandarin pinyin showcase. SIL Open Font License 1.1.",
    "ack.fonts.notosanshk":
      "Hong-Kong-locale CJK base font, variable weight — default base for the Cantonese showcase fonts. Glyph forms follow HK conventions (different stroke shapes for chars like 字 / 為 / 起 / 緣 / 緊 vs the Taiwan-locale Noto Sans TC). SIL Open Font License 1.1.",
    "ack.fonts.notosansjp":
      "Annotation font for the Cantonese-katakana mapping (variable weight). SIL Open Font License 1.1.",
    "ack.fonts.notosanskr":
      "Base font of the Korean font, and annotation font for the Cantonese-Hangul mapping (variable weight). SIL Open Font License 1.1.",
    "ack.fonts.chironsung":
      "Traditional-Chinese serif (Sung) base font; ships in Regular and Italic. SIL Open Font License 1.1.",
    "ack.fonts.chironhei":
      "Traditional-Chinese sans-serif (Hei) base font; ships in Regular and Bold. SIL Open Font License 1.1.",
    "ack.fonts.sourcehanserif":
      "Pan-CJK serif, Adobe's Source Han Serif — paired with the M+ 1m annotation in one of the Mandarin showcase combinations. SIL Open Font License 1.1.",
    "ack.fonts.xiaolai":
      "Simplified-Chinese handwriting-style base font (lxgw's Xiaolai SC) — paired with M+ Rounded 1c for a softer Mandarin pinyin showcase. SIL Open Font License 1.1.",
    "ack.fonts.huninn":
      "Annotation font — justfont's open-source Huninn (jf-openhuninn). Carries every Tâi-lô / POJ combining tone mark plus the nasal ⁿ and the o͘ dot. SIL Open Font License 1.1.",
    "ack.fonts.notoserif":
      "Latin annotation font used for the Cantonese romanizations (LSHK, Yale, Lau, Guangdong, Chishima). SIL Open Font License 1.1.",
    "ack.fonts.mplus1m":
      "Japanese fixed-width annotation font, paired with Source Han Serif for one of the Mandarin showcase combinations. SIL Open Font License 1.1.",
    "ack.fonts.mplusrounded":
      "Japanese rounded annotation font, paired with Xiaolai SC for the handwriting-style Mandarin showcase. SIL Open Font License 1.1.",
    "ack.fonts.googlesansthai":
      "Annotation font for the Cantonese-Thai mapping (variable weight), designed by Cadson Demak / IT Foundry. SIL Open Font License 1.1. \"Google Sans\" is a trademark of Google LLC.",
    "ack.canto.title": "Cantonese — reading data",
    "ack.canto.typeduck": "Jyutping (LSHK) reading data. CC BY 4.0.",
    "ack.canto.cuhk":
      "CUHK's 粵語審音配詞字庫 (Chinese Character Database with Cantonese readings).",
    "ack.canto.kodensha": "Cantonese Romanization Converter.",
    "ack.mandarin.title": "Mandarin (普通話 / 國語) — reading data",
    "ack.mandarin.body":
      "The Mainland 普通話 reading data (mandarin-cn) is built entirely from mozillazg's MIT-licensed datasets — taken from their permissive upstream, not from any OFL-licensed font project — with each character's default reading following the Unicode Unihan database's kMandarin field. Singapore and Malaysia officially adopt the same 普通話 standard, so they share mandarin-cn. The Taiwan 國語 variant (mandarin-tw-toned / mandarin-tw-zhuyin) is taken entirely from the Taiwan Ministry of Education's 《重編國語辭典修訂本》: every character and word reading, and the 注音 itself, follows the dictionary (e.g. 期 qí, 垃圾 lè sè), sourced from g0v's moedict-data. The technique of baking pinyin into the glyphs with contextual homograph disambiguation was pioneered by Mengshen-pinyin-font (OFL-1.1); Wing Font reuses none of its data files but gratefully acknowledges it as inspiration.",
    "ack.mandarin.pinyindata":
      "Per-character 普通話 readings (MIT; derived from Unihan).",
    "ack.mandarin.phrasepinyindata":
      "Word/phrase readings that drive contextual homograph disambiguation (MIT).",
    "ack.mandarin.unihan": "Unicode Han Database (Unihan) — upstream reading data.",
    "ack.mandarin.moedict":
      "Taiwan MOE 《國語辭典》 readings and 注音 used for the whole 國語 variant (mandarin-tw-toned / mandarin-tw-zhuyin), via g0v's moedict-data (CC BY-ND 3.0 TW).",
    "ack.thai.title": "Thai — reading data",
    "ack.thai.body": "The Thai romanization is the Paiboon system, as used in the teaching materials of the Thai Culture Association of Hong Kong (TCAHK), whose Thai classes are taught in Cantonese. The thai-ink project turned those materials into spelling-to-sound rules and a hand-checked vocabulary (~900 words, always preferred); the remaining ~84k common words come from PyThaiNLP's word lists, romanized automatically by the same rules, so they are approximations.",
    "ack.thai.tcahk": "Source of the romanization scheme and vocabulary: the association's Cantonese-medium Thai course materials.",
    "ack.thai.pythainlp": "Thai word lists and frequencies (Apache-2.0), used to extend the automatically romanized vocabulary.",
    "ack.inuktitut.title": "Inuktitut — reading data",
    "ack.inuktitut.body": "Inuktitut readings use the ICI standard roman orthography, converted from syllabics by qaniujaaqpait. The word list (~20k entries) is derived from word frequencies in the Nunavut Hansard; text © Legislative Assembly of Nunavut, CC BY 4.0. Long words not on the list are split into statistically learned pieces, which are not always true morphemes.",
    "ack.inuktitut.hansard": "Proceedings of the Legislative Assembly of Nunavut (CC BY 4.0), aligned by the National Research Council of Canada; distributed via OPUS. Used for word frequencies.",
    "ack.inuktitut.qaniujaaqpait": "Syllabics-to-roman converter (MIT), used to generate every reading.",
    "ack.license":
      "Each dataset and font is used under its own licence — check the upstream source before redistributing.",
    "ack.cta.showcase": "Browse the fonts",
    // Home
    "home.hero.title": "Wing Font",
    "home.hero.tagline":
      "Wing Font is {fonts} free, open-source fonts for {languages} languages that show each character's reading — Jyutping, Pinyin, Zhuyin, Tâi-lô and more — in plain text, with no HTML markup or plugins. Use them in Word, Pages, Canva, Adobe and browsers, and in PowerPoint with our add-in.",
    "home.faq.title": "Frequently asked questions",
    "home.faq.q1": "Is Wing Font free? Can I use it commercially?",
    "home.faq.a1": "Yes, it is completely free. The fonts are licensed under the SIL Open Font License 1.1, so you can use them for personal, teaching and commercial work, including print, slides and video. The only restriction is that you can't sell the font files on their own.",
    "home.faq.q2": "How do I use Wing Font in Word?",
    "home.faq.a2": "Download the TTF file and install it on your computer. Then pick it from Word's font menu, for example “Wing Sans Yue Jyutping”. Type as usual and the readings appear automatically.",
    "home.faq.q3": "Does it work in PowerPoint?",
    "home.faq.a3": "Yes, with the free [Wing Font PowerPoint add-in](#platform-powerpoint). PowerPoint doesn't apply a font's reading rules to Chinese text, so the add-in converts the text into characters PowerPoint can display.",
    "home.faq.q4": "Can I make my own annotation font?",
    "home.faq.a4": "Yes, in two ways. Online: on the Generate page, pick a base font, an annotation font and a reading table; everything runs in your browser, with no install or upload. Command line: run pip install wing-font, then use the wing-font command to build fonts in batches, offline or inside your own workflow.",
    "home.faq.q5": "How do I override the reading of a character?",
    "home.faq.a5": "There are two ways.\n\n1. **Pick another reading**: add a number after the character. For example, 行２ shows its second reading and 行０ shows no reading. In Word, use full-width digits.\n2. **Write your own reading**: after the character, type a full-width ０ and then the full-width romanization. For example, 行０ｚａａ１ shows zaa1 over 行. This works in Chinese fonts with custom-annotation support, such as Jyutping, Pinyin, Zhuyin and Tâi-lô.\n\nIf you find a wrong reading, please report it on GitHub.",
    "home.faq.q6": "Which languages and romanization schemes are supported?",
    "home.faq.a6": "There are currently {fonts} fonts covering {languages} languages: Cantonese (Jyutping, Yale, Sidney Lau, Wong Shik-ling, Guangzhou romanization, Chishima, Cangjie and sound-spelling in other scripts), Taiwanese (Tâi-lô, POJ, Taiwanese Phonetic Symbols, Taiwanese kana), Teochew, Mandarin (Pinyin, Zhuyin), Japanese, Korean, Thai, Arabic, Hindi and Inuktitut. You can also make your own scheme with the generator.",
    "home.hero.sampleCaption":
      "Plain UTF-8 text above, rendered by Wing Font itself.",
    "home.hero.cta.generate": "Generate your own font",
    "home.hero.cta.showcase": "Browse ready-made fonts",
    "home.platforms.title": "Works everywhere you do",
    "home.platforms.body":
      "Standard TTF and WOFF files. Drop them anywhere a custom font goes — no plug-ins, no special integration. Even on e-readers.",
    "home.platforms.free": "✓ And it's 100% free, no signup.",
    "home.platforms.learnMoreTitle": "Using it on your platform",
    "home.platforms.learnMoreSubtitle":
      "Pick the app or operating system you use most and see what to do.",
    "home.platforms.tabs.canva":
      "1. Open a design and click any text element.\n2. In the font picker, choose “**Upload a font**” and select the `.ttf` you downloaded.\n3. The font is ready to use immediately — no extra settings.\n\n*Free accounts may need a Canva Pro upgrade to upload custom fonts.*",
    "home.platforms.tabs.affinity":
      "1. Install the font through your operating system (see the **Windows / macOS / Linux** tabs).\n2. Quit and reopen Affinity Designer / Photo / Publisher.\n3. The font now appears in every font picker — no extra settings.",
    "home.platforms.tabs.adobe":
      "1. Install the font through your operating system.\n2. Quit and restart Illustrator / Photoshop / InDesign.\n3. The font appears in the font menu under its family name and is ready to use — no extra settings.",
    "home.platforms.tabs.word":
      "1. Install the font through your operating system.\n2. Quit and restart Word.\n3. Find the font under **Home > Font** and use it normally — no extra settings.\n\n**Manually picking a variant (Word-specific notes)**\n\nDigit suffix is 1-indexed: `字0` = bare kanji without annotation; `字1` = 1st (default) reading; `字N` = N-th reading.\n\nWord's text engine (DirectWrite) itemises half-width ASCII digits into a separate shaping run from adjacent CJK characters, which means the `字0` / `字1` / `字2` digit-trigger overrides DON'T fire in Word — the ligature can't bridge a shaping-run boundary. Two paths work reliably in Word instead:\n\n- **Fullwidth digits** — `字０`, `字１`, `字２`, `字１０` and so on (recommended; same 1-indexed decimal encoding as half-width, just typed with an IME's fullwidth mode)\n- **IME-friendly trigger** — `字丅零` (bare), `字丅一` (1st reading), …, `字丅九` (9th reading) — uses `丅` as a separator before a Chinese numeral; comfortable for Chinese-IME users\n\nBoth ride on OpenType's mandatory `ccmp` feature, so there's no Word setting to toggle, no ligature switch to find. Browsers, macOS Pages / Keynote, Canva, the Adobe suite, etc. accept all three notations — even the half-width `字1`, `字2` path works there. The fullwidth / IME notations exist specifically for Microsoft Word.",
    "home.platforms.tabs.powerpoint":
      "PowerPoint doesn't apply OpenType substitution (GSUB) to Chinese text, so notations like `行２` and word-based readings don't work there. Use the **Wing Font PowerPoint add-in** instead: it rewrites the text into characters PowerPoint can render.\n\n**Install the add-in**\n\nInstall the font through your operating system, download [manifest.xml](https://wing-font-ppt.chunlaw.io/manifest.xml \"download\"), then follow the steps for your platform.\n\n**Mac**\n\nCopy `manifest.xml` to `~/Library/Containers/com.microsoft.Powerpoint/Data/Documents/wef/` and restart PowerPoint.\n\n**Windows**\n\nOffice only loads add-ins from a network path, so the folder holding the manifest has to be shared first. The folder contains just this one settings file; nothing is uploaded.\n\n1. Create a new folder (for example `C:\\WingFontAddin`) and put `manifest.xml` in it.\n2. Right-click the folder > **Properties** > **Sharing** tab > **Share…** > pick your own account > **Share**.\n3. Back on the Sharing tab, copy the **Network Path** line (for example `\\\\DESKTOP-AB12\\WingFontAddin`).\n4. In PowerPoint, open **File > Options > Trust Center > Trust Center Settings > Trusted Add-in Catalogs**.\n5. Paste the network path into **Catalog Url** and click **Add catalog**.\n6. Tick **Show in Menu** in the list, then click **OK**.\n7. Close every PowerPoint window and start it again.\n8. Go to **Home > Add-ins > Advanced** (older versions: **Insert > My Add-ins**) > **Shared Folder** tab > select **Wing Font** > **Add**.\n\n**Windows install not working?**\n\n- **A message asks for `https://`**: you pasted a local path (`C:\\…`). Use the network path from step 3, the one starting with `\\\\`.\n- **No Shared Folder tab**: **Show in Menu** isn't ticked, or PowerPoint wasn't fully restarted.\n- **Trust Center options are greyed out**: the computer is managed by your organisation; ask IT to install it the **Microsoft 365 organisation** way below.\n- **You renamed the computer**: the network path changed; remove the old catalog in Trust Center and add it again.\n\n**Microsoft 365 organisation**\n\nAn admin uploads `manifest.xml` under **Admin center > Settings > Integrated apps > Upload custom apps**.\n\nA **Wing Font** button then appears on the **Home** tab; click it to open the task pane.\n\n**Use the add-in**\n\n1. Select some text (or a whole text box) and click **Convert selection**.\n2. Select a few characters, or put the cursor next to one, and the pane lists each character's readings; click one to switch.\n3. **Restore** removes the reading marks in the selection, leaving plain characters.\n\nThe add-in converts with its own downloaded copy of the font, while PowerPoint renders with the installed one, so both must be the same build. The pane shows the font's version string for comparing with Font Book or Windows font properties; if they differ, pick the installed font file in the pane.",
    "home.platforms.tabs.iwork":
      "1. Install the font via macOS **Font Book** (see the **macOS** tab).\n2. Open Pages or Keynote; the font appears in **Format > Font** under its family name and is ready to use — no extra settings.",
    "home.platforms.tabs.web":
      "1. Upload the `.woff` and `.ttf` to your server (or anywhere your CSS can reach them).\n2. Add the `@font-face` snippet from the generator's Step 6 dialog to your stylesheet.\n3. Use the font like any other: `font-family: 'YourFamilyName'`.\n\n*Works automatically in Chrome, Firefox, and Safari — no extra settings.*",
    "home.platforms.tabs.windows":
      "1. Right-click the `.ttf` file and choose “**Install**” (or “Install for all users” for system-wide access).\n2. Alternatively, drag the `.ttf` into **Settings > Personalization > Fonts**.\n3. **Restart any application** that was already running, otherwise it won't see the new font.",
    "home.platforms.tabs.macos":
      "1. Double-click the `.ttf` file — **Font Book** opens automatically.\n2. Click “**Install Font**” in the Font Book preview window.\n3. The font becomes immediately available in every application — no restart needed.",
    "home.platforms.tabs.linux":
      "1. Copy the `.ttf` to `~/.fonts/` (current user) or `/usr/share/fonts/truetype/` (all users).\n2. Run `fc-cache -f` to refresh the font cache.\n3. **Restart** any GUI applications you want to use the font in.",
    "home.platforms.tabs.ereader":
      "E-readers work as long as their text renderer applies OpenType GSUB `ccmp` — modern HarfBuzz-based pipelines do. Three devices are confirmed; others are worth trying.\n\n**Kindle** (Paperwhite 4+, Oasis, Scribe; recent firmware)\n1. Open your EPUB / AZW3 in Calibre and embed the Wing Font under **Fonts**.\n2. Send to your Kindle over USB or via the **Send-to-Kindle** email service.\n3. The custom font applies automatically; annotations render in line with the base characters.\n\n**Kobo** (Clara, Libra, Sage, Elipsa, Forma; recent firmware)\n1. Connect your Kobo via USB, create `.kobo/fonts/` at the root if it's not there.\n2. Drop the `.ttf` into `.kobo/fonts/`.\n3. Eject; in **Settings → Reading Settings → Font**, select Wing Font.\n\n**Boox / other Android e-readers** (Onyx Boox, Meebook, Likebook…)\n1. Use any reader app that supports custom fonts — **Moon+ Reader** and **KOReader** are well-tested.\n2. Copy the `.ttf` to the reader app's font folder, or install it as a system font via Android settings.\n3. Apply in the app's font picker.\n\n*PocketBook, Tolino, and other HarfBuzz-based e-readers should work too but haven't been verified on hardware. reMarkable is primarily a PDF reader and doesn't reliably honour GSUB features in EPUB.*",
    "home.what.title": "What it is",
    "home.what.body":
      "Wing Font is a font-generation tool. Give it two TTFs (one for the base characters, one for the annotation glyphs) plus a CSV mapping characters to annotations, and it produces a new OpenType font whose glyphs have those annotations baked in. The output works anywhere a custom font can be loaded — websites, Word, Telegram, email, you name it.",
    "home.who.title": "Who it's for",
    "home.who.body":
      "- **Ethnic-minority students**: can write Chinese but not read it aloud? Every character carries its reading, so you can read on your own.\n- **Teachers**: make worksheets and slides with readings straight in Word or PowerPoint — no annotating character by character.\n- **Self-learners**: use it as a Cantonese pronunciation font to learn Cantonese — or Taiwanese, Mandarin, Japanese and Thai — reading along as you go.\n- **Not learned Jyutping yet?** Start with a script you already read, such as Thai or katakana (sound-spelling), and speak from day one.",
    "home.how.title": "How it works",
    "home.how.body":
      "The whole pipeline runs in your browser via Pyodide (WebAssembly). No Python install, no uploads to a server, no fees, no data leaves your machine.",
    "home.features.title": "Features",
    "home.features.f1.title": "Annotations in plain text",
    "home.features.f1.body":
      "Romanization is baked into the glyph itself — no HTML <ruby> markup needed. Copy the text anywhere and the annotations travel with it.",
    "home.features.f2.title": "Context-aware",
    "home.features.f2.body":
      "Polyphonic characters auto-switch based on the surrounding word — e.g. 銀行 vs 行人 — via an OpenType Chain Contextual Substitution under the `ccmp` feature.",
    "home.features.f3.title": "Manual variant picker",
    "home.features.f3.body":
      "1-indexed digit suffix to override the automatic reading:\n\n- `字0` → bare kanji, no annotation on top\n- `字1` → 1st reading (= default; same as typing `字` alone)\n- `字2` → 2nd reading\n- `字10` → 10th reading (use the full decimal for readings beyond the 9th)\n\n**In Microsoft Word**: half-width ASCII digits get split into a separate shaping run by DirectWrite, so the ligature can't fire across the boundary — use **fullwidth digits** `字０`, `字１`, `字２` (or the IME-friendly `字丅零`, `字丅一`, `字丅二`) instead. Fullwidth digits are East-Asian-Width=F, which keeps them in the surrounding CJK run, and the override fires correctly.",
    "home.features.f4.title": "Fully local",
    "home.features.f4.body":
      "Your fonts and mapping never leave your browser. Everything runs client-side.",
    "home.features.f5.title": "DIY annotations",
    "home.features.f5.body":
      "Add a DIY annotation inventory in Step 3 when generating, and people using the font can set any character's reading themselves: after a character, type a full-width ０ to strip its reading, then the full-width romanization — e.g. 行０ｚａａ１ shows zaa1 over 行. Built-in inventories for Jyutping, Pinyin, Zhuyin and Tâi-lô, or upload your own CSV. Currently Chinese (Han) base fonts only.",
    // Showcase
    "showcase.tryIt": "Try typing here",
    "common.toFullWidth": "Half-width → full-width",
    "showcase.share": "Share link",
    "showcase.shareCopied": "Link copied to clipboard",
    "showcase.shareFailed": "Couldn't copy — please copy the URL bar manually",
    "showcase.refreshFonts": "Refresh fonts",
    "showcase.upload": "Upload font",
    "showcase.uploadAdded": "Added {name}",
    "showcase.uploadBadFormat":
      "Doesn't look like a font (expected .ttf / .otf / .woff / .woff2)",
    "showcase.uploadTooLarge": "File too large (100 MB max)",
    "showcase.uploadReadFailed": "Couldn't read the file",
    "showcase.emptyHint": "Pick a font to start comparing.",
    "showcase.allFonts": "All fonts",
    "specimen.reportError":
      "Spot an annotation error? Please [report it on GitHub](https://github.com/chunlaw/wing-font-generator/issues/new?title=Annotation%20error%20in%20{name}).",
    "showcase.userFonts.zh": "自家字體",
    "showcase.userFonts.en": "Your fonts",
    "picker.dialect": "Script / category",
    "picker.font": "Font",
    "picker.noOptions": "No matches",
    "picker.addAriaLabel": "Add font to comparison",
    "specimen.editorAriaLabel": "Type or paste text in this font",
    "specimen.about.title": "About this font",
    "specimen.about.summary": "{name} is a free {dialect} font with the reading printed on every character, so plain typed text shows its pronunciation without ruby markup. Characters come from {base}; readings are set in {annotation}.",
    "specimen.about.language": "Language",
    "specimen.about.scheme": "Annotation",
    "specimen.about.base": "Characters",
    "specimen.about.annotation": "Annotation font",
    "specimen.about.mapping": "Reading table",
    "specimen.about.license": "License",
    "specimen.about.siblings": "Other styles with this annotation",
    "step1.recentFonts.title": "Recent fonts",
    "step1.recentFonts.pin": "Pin",
    "step1.recentFonts.unpin": "Unpin",
    "step1.recentFonts.pinCap": "Unpin one first (max 4 pinned)",
    "step1.recentFonts.remove": "Remove",
    "step1.recentFonts.clearAll": "Clear all",
    "step1.recentFonts.clearConfirm":
      "Clear all unpinned recent fonts? Pinned entries will stay.",
    "step1.recentFonts.redownloadTtf": "Download .ttf",
    "step1.recentFonts.redownloadWoff": "Download .woff",
    "step1.recentFonts.justNow": "just now",
    "step1.recentFonts.minutesAgo": "{n} min ago",
    "step1.recentFonts.hoursAgo": "{n} h ago",
    "step1.recentFonts.daysAgo": "{n} d ago",
    "step1.recentFonts.viewSpecimen": "View specimen",
    "step4.family.collisionHint":
      "You've already generated a font with this family name. If you plan to install both on your OS or in Word, consider a distinct name to avoid font-table conflicts.",
    "step4.family.tooLong":
      "{n} / {max} characters — too long. Windows' font registry silently truncates family names over {max} characters, which makes Word route HKSCS Cantonese characters (啲, 嘅, 嗰, 咗, 噉, 嚟, 唔, 攞) to Microsoft JhengHei UI instead of your font. Shorten to {max} characters or fewer.",
    "displayOptions.toggle": "Display options",
    "displayOptions.fontSize": "Font size",
    "displayOptions.letterSpacing": "Letter spacing",
    "displayOptions.reset": "Reset to default",
    // About
    "about.hero.title": "About Wing Font",
    "about.hero.tagline":
      "Why this tool exists, who uses it, and how to get involved.",
    "about.origin.title": "Origin",
    "about.origin.body":
      "Chinese characters can be annotated with LSHK Jyutping, with fanqie, even with hiragana. By extension: Wei Tau, Teochew, Taiwanese, Hokkien, Shanghainese — all of them deserve the same treatment. Wing Font ships these as WOFF fonts the browser can load directly. The general reader doesn't need to install anything: they open a page built by a developer who used the font, and the annotations are just there. Singing along to lyrics, reading classical poetry out loud, teaching Cangjie input to a child returning to Hong Kong — all become a little less effortful.",
    "about.opensource.title": "Why free and open source?",
    "about.opensource.body":
      "If I were to speak in all the tongues of men, time would still be finite — but together we can push language and writing forward. Open source also lets designers compose annotated variants of their own typefaces. Many fonts are under restrictive licences and we can't redistribute the derived output ourselves; but a designer with their own font and the source code can build their version and ship it themselves. To that end, the same generation pipeline also ships as a [Python command-line tool](https://github.com/chunlaw/wing-font-generator/tree/main/python#readme) — handy for batch jobs, integrating into your own workflow, or running fully offline.",
    "about.dialects.title": "Beyond Cantonese",
    "about.dialects.body":
      "Wing Font began with Cantonese. It now also covers Taiwanese, Teochew and Mandarin, plus Japanese furigana, Korean, Thai, Arabic, Hindi and Inuktitut, each with a choice of annotation schemes — Taiwanese, for example, has Tâi-lô, POJ and several regional accents. Browse them all in the showcase, or pick a scheme on the generator page and build your own. More languages are always welcome.",
    "about.contribute.title": "Get involved",
    "about.contribute.intro":
      "Wing Font is never finished. These are the gaps where new hands help the most.",
    "about.contribute.code.title": "Code",
    "about.contribute.code.body":
      "Pull requests welcome. If you write code, you'll find the GitHub link.",
    "about.contribute.design.title": "Design",
    "about.contribute.design.body":
      "The current annotation placement isn't always optimal. Join the Telegram group to discuss which typefaces and proportions work best.",
    "about.contribute.data.title": "Mappings",
    "about.contribute.data.body":
      "Romanization data is the most error-prone part of the project — it's sourced from heterogeneous upstream projects and processed with AI-assisted tooling, so wrong readings, missing dialect variants, and bad multi-character segmentation are all plausible. If you spot one in a dialect you know, the easiest path is [filing a GitHub issue](https://github.com/chunlaw/wing-font-generator/issues) or joining the [Telegram group](https://t.me/wingfont).",
    "about.support.title": "Want to show support?",
    "about.support.body":
      "Thank you in advance. I also built a Hong Kong bus app — try [hkbus.app](https://hkbus.app) if you're local. Sponsoring on [GitHub Sponsors](https://github.com/sponsors/chunlaw) is also genuinely appreciated.",
    "about.cta.generate": "Make your own font",
    "about.cta.showcase": "Browse ready-made fonts",
    "about.cta.telegram": "Join the Telegram group",
    "about.cta.github": "View on GitHub",
    // Generate
    "generate.title": "Generate your own annotation font",
    "generate.runtime.ready":
      "Font engine ready. First generation typically takes 30–120 seconds.",
    "generate.runtime.loading": "Loading font engine: ",
    "generate.button.generate": "Generate",
    "generate.button.generating": "Generating…",
    "generate.button.next": "Next",
    "generate.button.back": "Back",
    "generate.button.regenerate": "Regenerate",
    "generate.error.prefix": "Error: ",
    "generate.step1.label": "Fonts",
    "generate.step2.label": "Mappings",
    "generate.step3.label": "DIY annotations",
    "generate.step4.label": "Parameters",
    "generate.step5.label": "Generate",
    "generate.step6.label": "Preview & download",
    "step3.title": "Step 3: DIY annotations (optional)",
    "step3.description": "Add a manual-annotation inventory (--diy-annotations) so people using the font can set any character's reading themselves: after a character, type a full-width ０ to strip its reading, then the full-width romanization — e.g. 行０ｚａａ１ shows zaa1 over 行. Currently Chinese (Han) base fonts only. Skip this step if you don't need it.",
    "step3.preset": "Built-in inventory",
    "step3.none": "None",
    "step3.custom": "Custom file",
    "step3.upload": "Import CSV",
    "step3.clear": "Remove",
    "step3.loaded": "Loaded {name}: {count} annotations",
    "step3.example": "Example: type {input} → shows {anno}",
    "step3.needsOptimize": "DIY annotations need Optimize (-opt) turned on, or the font may exceed the 65,535-glyph limit. Turn it on in Parameters.",
    "step3.format": "CSV format: one \"input,annotation\" per line, e.g. ｚａａ１,zaa1. Inputs must be full-width letters/digits; a single column is converted to full-width automatically. Applied to the full Generate only — the live preview doesn't include DIY annotations.",
    // Step 1
    "step1.title": "Step 1: Choose fonts",
    "step1.description":
      "Upload two TTFs — one for the base Chinese character, one for the small romanization letterforms. Or use the bundled defaults.",
    "step1.base.label": "Base font (Chinese)",
    "step1.base.hint": "Usually a Song (serif) or Kai face",
    "step1.anno.label": "Annotation font",
    "step1.anno.hint": "Noto Serif for Latin romanizations; a CJK font for mappings like cangjie",
    "step1.upload": "Upload TTF",
    "step1.useDefault": "Use default",
    "step1.presetLabel": "Built-in font",
    "step1.variableAxes": "Variable font axes",
    "step1.preview.title": "Glyph preview",
    "step1.preview.hint": "Sample glyphs appear here once a font is loaded.",
    "step1.preview.notLoaded": "(no font loaded)",
    "step1.parseError": "Could not parse font: ",
    // Step 2
    "step2.title": "Step 2: Character mappings",
    "step2.description":
      "Import a CSV with character → romanization mappings, or search, add, edit and delete entries directly.",
    "step2.import.button": "Import CSV",
    "step2.import.useDefault": "Use default (canto-lshk)",
    "step2.import.preset": "Built-in mapping",
    "step2.import.presetCustom": "Custom",
    "step2.import.presetCategory": "Category",
    "step2.import.presetChoose": "Choose a scheme…",
    "step2.export.button": "Export CSV",
    "step2.clear.button": "Clear all",
    "step2.count": "{count} entries",
    "step2.search.placeholder": "Search characters or romanization…",
    "step2.add.button": "Add row",
    "step2.add.chars": "Characters (e.g. 行 or 銀行)",
    "step2.add.annos": "Romanization (e.g. hong4 or ngan4 hong4)",
    "step2.add.weight": "Weight",
    "step2.add.weightHint":
      "Leave blank for 1. Higher values prioritise this reading: affects the default reading, variant truncation, and word-rule order.",
    "step2.add.commit": "Add",
    "step2.col.chars": "Characters",
    "step2.col.annos": "Romanization",
    "step2.col.weight": "Weight",
    "step2.col.actions": "",
    "step2.empty":
      "No mappings loaded yet. Use the buttons above to import a CSV or add a row.",
    "step2.coverage.baseOk": "Base font ✓ all {total} characters covered",
    "step2.coverage.baseMissing":
      "Base font ⚠ missing {missing} of {total} characters in your mappings",
    "step2.coverage.annoOk":
      "Annotation font ✓ all {total} characters covered",
    "step2.coverage.annoMissing":
      "Annotation font ⚠ missing {missing} of {total} characters in your mappings",
    "step2.coverage.show": "Show missing",
    "step2.coverage.hide": "Hide",
    "step2.coverage.baseLabel": "Missing from base font:",
    "step2.coverage.annoLabel": "Missing from annotation font:",
    "step2.coverage.andMore": "and {n} more",
    "step2.confirmDelete": "Delete this row?",
    // Step 4
    "step4.title": "Step 4: Parameters",
    "step4.description":
      "Tune glyph sizes, vertical position, and output options.",
    "step4.family": "Family name",
    "step4.familyHint": "Written into the font's name table",
    "step4.advancedSectionLabel": "Advanced",
    "step4.triggerChar.label": "Variant trigger character",
    "step4.triggerChar.hint":
      "Types as `<char><trigger><numeral>` to manually pick a reading: `行丅零` = bare character (no annotation), `行丅一` = 1st reading (default), `行丅二` = 2nd reading, …, `行丅九` = 9th reading. Default trigger `丅` (U+4E05) is deliberately rare so it doesn't collide with normal text — replace it with whatever your IME can produce easily (e.g. `々`, `〇`). The font also ships parallel 1-indexed half-width digit (`字0`, `字1`, `字2`) and **fullwidth digit (`字０`, `字１`, `字２`)** trigger paths, both emitted automatically. **Microsoft Word note**: DirectWrite splits the half-width digit into a separate shaping run, so `字1`, `字2` don't fire in Word — fullwidth `字１`, `字２` or the IME-friendly `字丅一`, `字丅二` are the Word-reliable paths.",
    "step4.triggerChar.hintDisabled":
      "Trigger+numeral override is disabled. Users can still pick variants via 1-indexed half-width digits (`字0` = bare, `字1` = 1st reading, `字N` = N-th reading) or fullwidth digits (`字０`, `字１`, `字N`); the fullwidth path is the one that fires in Microsoft Word.",
    "step4.outAscent.label": "Output ascent (font units)",
    "step4.outAscent.hint":
      "Blank = auto: the build measures the tallest composed glyph and raises hhea.ascent + OS/2.usWinAscent just enough to clear it, so Word / Pages / Canva don't clip the top of the annotation — no guessing a value. sTypoAscender is left alone, so line spacing is unchanged. Fill in a number only to pin an exact ascent (disables auto-fit) — e.g. a deliberately roomier line height.",
    "step4.cli.sectionLabel": "Equivalent CLI command",
    "step4.cli.helperText":
      "Run this from `python/` in a wing-font-generator checkout to reproduce the same build locally. File paths use the repo layout (input_fonts/, mappings/); substitute your actual local paths for any custom-uploaded fonts.",
    "step4.cli.copyTooltip": "Copy command",
    "step4.cli.copiedTooltip": "Copied!",
    "step4.cli.copyAriaLabel": "Copy CLI command",
    "step4.baseScale": "Base glyph scale",
    "step4.annoScale": "Annotation scale",
    "step4.annoSpacing": "Annotation letter-spacing (em — positive loosens, negative tightens)",
    "step4.yOffset": "Annotation vertical offset (em ratio)",
    "step4.invert": "Invert: annotation below, base above",
    "step4.optimize": "Subset (drop unused glyphs)",
    "step4.preview.title": "Live preview",
    "step4.preview.description":
      "Re-renders automatically whenever you change a parameter — no need to trigger it manually. Each run takes about 10–20 seconds, depending on font size and mapping length.",
    "step4.preview.updating": "Updating…",
    "step4.preview.firstRun": "Rendering the first sample…",
    "step4.preview.idle": "Waiting to render…",
    "step4.preview.sampledLabel": "Sampled mapping",
    "step4.preview.customLabel": "Preview text",
    "step4.preview.notReady":
      "Pick fonts and add at least one mapping first.",
    "step4.preview.showGuides": "Show typographic guides (baseline, ascent, etc.)",
    "step4.previewText.label": "Preview text",
    "step4.previewText.placeholder": "Leave empty to auto-pick",
    "step4.previewText.helper":
      "Type the text you want to preview — uses whichever mappings cover it.",
    // Step 5
    "step5.title": "Step 5: Generate font",
    "step5.description": "Press Generate to start. The progress feed below shows each step of the pipeline in real time.",
    "step5.empty": "Not started. Click the button below to generate.",
    "step5.run.idle": "Generate",
    "step5.run.running": "Generating",
    "step5.copy": "Copy log",
    "step5.copied": "Copied",
    // Step 6
    "step6.title": "Step 6: Preview & download",
    "step6.description":
      "The generated font is loaded as `@font-face` so you can type below to see it in action.",
    "step6.noResult": "No result yet. Complete Step 5 first.",
    "step6.sampleText":
      "Hello world — try typing 銀行, 行家, 行0 (bare, no annotation), 行1 (1st reading, same as 行 alone), 行2 (2nd reading), 行１ 行２ (fullwidth, works in Word), 行丅一, or 畫畫",
    "step6.download.ttf": "Download TTF",
    "step6.download.woff": "Download WOFF",
    "step6.cssSnippet.title": "Use in your stylesheet",
    "step6.cssSnippet.button": "Embed in website",
    "step6.cssSnippet.copy": "Copy snippet",
    "step6.cssSnippet.copied": "Copied",
    "step6.cssSnippet.hint":
      "Save the downloaded `.woff` and `.ttf` to the **same folder** as your stylesheet, or update the `url()` paths to point at wherever you host them.",
    "step6.cssSnippet.close": "Close",
    "step6.cssSnippet.designAppTitle": "Using it in a design app",
    "step6.cssSnippet.designAppHint":
      "Override paths all ride on OpenType `ccmp`, which is mandatory and applied without any text-setting toggles. **Canva, InDesign, Pages, Keynote, the Adobe suite** and modern browsers accept every form: **word-context** (`銀行/行人`), **1-indexed half-width digit** (`字0` = bare, `字1` = 1st reading, `字N` = N-th), **fullwidth digit** (`字０`, `字１`, `字N`), and **trigger+numeral** (`字丅零`, `字丅一`, …).\n\n**Microsoft Word note**: DirectWrite splits the half-width digit (`字1`, `字2`) into a separate shaping run from the adjacent CJK character, so that one path doesn't fire in Word. Use fullwidth digits (`字１`, `字２`) or the IME-friendly `字丅一`, `字丅二` notation instead — both work in Word. Word-context auto-switching (`銀行 / 行人`) is unaffected and works normally.",
  },
  ja: JA,
};
