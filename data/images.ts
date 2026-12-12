/**
 * Image sources, all served from /public. Images copied from the old CDN are in /public/images/cdn;
 * data/image-routes.json maps each original address to its local path.
 */
export const IMAGES = {
  logoWhite: "/images/site/soothsayer-logo-white.webp",
  augentLogo: "/images/site/6a79c9db5bf2abbaa6f61680_Augent-Logo.svg",
};

/** `fill: true` marks artwork with solid coloured shapes; it is greyed out instead of turned black. */
export type ClientLogo = { name: string; src: string; width: number; height: number; fill?: boolean };

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Dow", src: "/images/site/6866b1d280bd0335ad8ab790_dow.png", width: 300, height: 200, fill: true },
  { name: "Whirlpool", src: "/images/site/68e2249f5f5241a3d339cbd6_Whirlpool.png", width: 122, height: 41 },
  { name: "Abercrombie & Fitch", src: "/images/site/68e2249f5f5241a3d339cbd8_Abercrombie-Fitch-Dark.png", width: 171, height: 88 },
  { name: "SABIC", src: "/images/site/6866b1d280bd0335ad8ab789_sabic.png", width: 300, height: 200 },
  { name: "Wendy's", src: "/images/site/6866b1d280bd0335ad8ab78b_wendy-s.png", width: 300, height: 200, fill: true },
  { name: "Ford", src: "/images/site/6866b1d280bd0335ad8ab78f_Ford.png", width: 300, height: 200, fill: true },
  { name: "GEA", src: "/images/site/6866b1d280bd0335ad8ab78c_gea.png", width: 300, height: 200 },
  { name: "DHL", src: "/images/site/6866b1d280bd0335ad8ab78d_DHL.png", width: 300, height: 200, fill: true },
  { name: "Dun & Bradstreet", src: "/images/site/6866b1d280bd0335ad8ab78e_dun---bradstreet.png", width: 300, height: 200 },
];

/**
 * Case-study art: the originals from the live site's CDN (800 × 600), so the
 * expanded card (about 760 × 575) shows them near 1:1 instead of stretching a
 * 266 × 384 thumbnail almost 3×.
 */
export const CASE_STUDY_IMAGES = {
  invoices: "/images/site/invoice-processing-case-study.jpg",
  rawMaterials: "/images/site/66acbef0184b4ec374b23fd9_AI-Driven-Demand-And-Price-Prediction-For-Raw-Materials-For-A-Global-Chemical-Manufacturer.jpg",
  underwriting: "/images/site/66acbf031f85f7fd3415a7d1_Al-Based-Underwriting-model.jpg",
  revenue: "/images/site/66ab53b4b0019e2854ffc70e_3.webp",
  shipFromStore: "/images/site/66acbf15c143f292ad5a30f8_Ship-From-Store-Optimization.jpg",
  furnaces: "/images/site/66ab53b4bf81bfba50e8ff8c_6.webp",
};

/** YouTube's own thumbnail for a video id. */
export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
