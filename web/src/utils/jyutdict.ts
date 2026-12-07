/**
 * Yue (粵語) dialect locations from the 泛粵大典 open character tables
 * (github.com/JyutdictEB/JyutdictOpenData, CC BY-SA 4.0). One entry per
 * mapping python/mappings/jyutdict/jyutdict-<kebab>.csv, built as the
 * font "Wing Sans Yue <words>" in deploy-pages.yml. Keep the three lists
 * in sync (gen_jyutdict.py fails on a location missing from its SLUGS).
 */
export interface JyutdictPlace {
  /** CamelCase slug: font name "WingSansYue" + slug. */
  slug: string;
  /** Location name as 泛粵大典 lists it. */
  zh: string;
}

export const JYUTDICT_PLACES: JyutdictPlace[] = [
  { slug: "Guangzhou", zh: "廣州" },
  { slug: "Huangcun", zh: "廣州黃村" },
  { slug: "ShundeDaliang", zh: "順德大良" },
  { slug: "ZhongshanShiqi", zh: "中山石岐" },
  { slug: "Jiangmen", zh: "江門（白話）" },
  { slug: "HetangShang", zh: "江門荷塘上" },
  { slug: "HetangXia", zh: "江門荷塘下" },
  { slug: "Shuinan", zh: "江門水南" },
  { slug: "Shiwan", zh: "江門石灣" },
  { slug: "Baisha", zh: "江門白沙" },
  { slug: "Zilai", zh: "江門紫萊" },
  { slug: "Jiaotou", zh: "江門滘頭" },
  { slug: "Shazaiwei", zh: "江門沙仔尾" },
  { slug: "Xuding", zh: "江門墟頂" },
  { slug: "XinhuiTianhu", zh: "新會天湖" },
  { slug: "XinhuiHuicheng", zh: "新會會城" },
  { slug: "TaishanDajiang", zh: "台山大江" },
  { slug: "Zhaoqing", zh: "肇慶" },
  { slug: "ZhaoqingFucao", zh: "肇慶甫草" },
  { slug: "LuodingSulong", zh: "羅定素龍" },
  { slug: "YangchunHeshui", zh: "陽春合水" },
  { slug: "Gaozhou", zh: "高州" },
  { slug: "GaozhouShigu", zh: "高州石鼓" },
  { slug: "ZhanjiangChikan", zh: "湛江赤坎" },
  { slug: "SuixiSuicheng", zh: "遂溪遂城" },
  { slug: "SuixiCaotan", zh: "遂溪草潭" },
  { slug: "WuzhouFudian", zh: "梧州扶典" },
  { slug: "Rongxian", zh: "容縣" },
  { slug: "GuigangGuicheng", zh: "貴港貴城" },
  { slug: "LuchuanMapo", zh: "陸川馬坡" },
  { slug: "Nanning", zh: "南寧" },
];

/** "TaishanDajiang" -> "taishan-dajiang" (the CSV / preset key suffix). */
export const jyutdictKebab = (slug: string): string =>
  slug.replace(/(?<!^)(?=[A-Z])/g, "-").toLowerCase();

/** "TaishanDajiang" -> "Taishan Dajiang" (the family-name words). */
export const jyutdictWords = (slug: string): string =>
  slug.replace(/(?<!^)(?=[A-Z])/g, " ");

export const isJyutdictFont = (fontName: string): boolean =>
  JYUTDICT_PLACES.some((p) => fontName === `WingSansYue${p.slug}`);
