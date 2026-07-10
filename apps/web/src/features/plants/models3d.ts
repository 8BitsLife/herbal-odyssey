// Plants that ship a pre-built interactive 3D model. Each is a self-contained
// HTML file served statically from public/plant-3d/<slug>.html and shown in an
// iframe overlay from the plant detail page.
const SLUGS_WITH_3D = new Set<string>([
  "aloe-vera",
  "amla",
  "aparijita",
  "arjuna",
  "arnica",
  "ashwagandha",
  "atis",
  "bael",
  "bhringraj",
  "bibhitaki",
  "black-pepper",
  "brahmi",
  "cardamom",
  "clove",
  "fennel",
  "fenugreek",
  "giloy",
  "ginger",
  "gokshura",
  "gudmar",
  "haritaki",
  "hing",
  "jatamansi",
  "kalmegh",
  "kutki",
  "lemongrass",
  "manjistha",
  "mulethi",
  "nagarmotha",
  "neem",
  "patha",
  "punarnava",
  "safed-musli",
  "sarpagandha",
  "shallaki",
  "shatavari",
  "tulsi",
  "turmeric",
  "vacha",
  "vidanga",
]);

export function has3dModel(slug: string): boolean {
  return SLUGS_WITH_3D.has(slug);
}

export function model3dUrl(slug: string): string {
  return `/plant-3d/${slug}.html`;
}
