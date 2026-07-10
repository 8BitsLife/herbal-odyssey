// The 30 finest AYUSH specimens — every one has a full interactive 3D model
// at /plant-3d/<slug>.html, and each entry below carries the species'
// *botanical character* (habit, leaf shape, palette, flower) mirrored from
// those hand-built models so the garden plants read as the real thing.
//
// habit:  herb | sapling | rosette | fan | grass | climber | creeper
// leaf:   len/wid (m), tip (width-profile exponent), serr (serration 0-1),
//         lobe (cordate base 0-1), arch/curl (upward bow / tip droop),
//         fold (midrib channel), c0→c1 (base→tip colour), rib (midrib glow)
// flower: kind = spike | daisy | cluster | umbel | cone | bells | drupe | none

export const PLANTS = [
  // -- once the inner court; moved to the outer ring so the banyan court stays open --
  {
    slug: "tulsi", name: "Tulsi", botanical: "Ocimum tenuiflorum", system: "Ayurveda",
    ring: "outer", habit: "herb", size: 1.0,
    leaf: { len: 0.11, wid: 0.055, serr: 0.5, teeth: 11, c0: "#7fae52", c1: "#44712f", rib: 0.2 },
    stem: { woody: "#5a3d24", green: "#4b6b34" },
    flower: { kind: "spike", color: "#b6a1cf", accent: "#4a5c3a" },
    extra: { branches: 6 },
  },
  {
    slug: "ashwagandha", name: "Ashwagandha", botanical: "Withania somnifera", system: "Ayurveda",
    ring: "outer", habit: "herb", size: 1.0,
    leaf: { len: 0.13, wid: 0.07, c0: "#6f924c", c1: "#4e7038", rib: 0.14 },
    stem: { woody: "#6a5238", green: "#5f7a42" },
    flower: { kind: "cluster", color: "#e07820", accent: "#c9d96a" }, // the famous orange berries
    extra: { branches: 5 },
  },
  {
    slug: "aloe-vera", name: "Aloe Vera", botanical: "Aloe barbadensis", system: "Ayurveda",
    ring: "outer", habit: "rosette", size: 1.0,
    leaf: { len: 0.58, wid: 0.105, c0: "#82a458", c1: "#557737" },
    stem: { woody: "#5c7a3e", green: "#5c7a3e" },
    flower: { kind: "bells", color: "#e2733e", accent: "#f0c04c" },
  },
  {
    slug: "turmeric", name: "Turmeric", botanical: "Curcuma longa", system: "Ayurveda",
    ring: "outer", habit: "fan", size: 1.0,
    leaf: { len: 0.85, wid: 0.15, tip: 0.62, arch: 0.3, curl: 0.55, fold: 0.3, c0: "#4c7a34", c1: "#588a3f", rib: 0.26 },
    stem: { woody: "#6a8a4a", green: "#6a8a4a" },
    flower: { kind: "cone", color: "#8fae5e", accent: "#e6a8d0" },
    extra: { blades: 9 },
  },
  {
    slug: "ginger", name: "Ginger", botanical: "Zingiber officinale", system: "Ayurveda",
    ring: "outer", habit: "fan", size: 1.0,
    leaf: { len: 0.55, wid: 0.075, tip: 0.7, arch: 0.25, curl: 0.5, fold: 0.2, c0: "#4f8a3f", c1: "#3f7a30", rib: 0.2 },
    stem: { woody: "#5f8a42", green: "#5f8a42" },
    flower: { kind: "cone", color: "#7a9c4f", accent: "#c94f3f" },
    extra: { blades: 13, upright: 0.5 },
  },
  {
    slug: "brahmi", name: "Brahmi", botanical: "Bacopa monnieri", system: "Ayurveda",
    ring: "outer", habit: "creeper", size: 1.0,
    leaf: { len: 0.05, wid: 0.032, tip: 1.15, c0: "#4e8f4a", c1: "#3f7a3d", rib: 0.1 },
    stem: { woody: "#5c7a4e", green: "#5c9a52" },
    flower: { kind: "daisy", color: "#f2f0fa", accent: "#e8d060" },
    extra: { runners: 12 },
  },

  // ---------------- mid beds (before the lake) ----------------
  {
    slug: "giloy", name: "Giloy", botanical: "Tinospora cordifolia", system: "Ayurveda",
    ring: "mid", habit: "climber", size: 1.0,
    leaf: { len: 0.15, wid: 0.13, lobe: 0.7, c0: "#4a8f3c", c1: "#316024", rib: 0.18 },
    stem: { woody: "#7a7562", green: "#5a9a3e" },
    flower: { kind: "cluster", color: "#d9c94a", accent: "#d9c94a" },
    extra: { turns: 3.4 },
  },
  {
    slug: "shatavari", name: "Shatavari", botanical: "Asparagus racemosus", system: "Ayurveda",
    ring: "mid", habit: "climber", size: 1.0,
    leaf: { len: 0.065, wid: 0.005, arch: 0.2, c0: "#6aa050", c1: "#548a3e", rib: 0 },
    stem: { woody: "#7a8a5a", green: "#6a9a4e" },
    flower: { kind: "cluster", color: "#f4f2e6", accent: "#f4f2e6" },
    extra: { turns: 4.2, needles: true },
  },
  {
    slug: "fenugreek", name: "Fenugreek", botanical: "Trigonella foenum-graecum", system: "Ayurveda",
    ring: "mid", habit: "herb", size: 0.9,
    leaf: { len: 0.055, wid: 0.04, tip: 1.1, serr: 0.25, teeth: 8, c0: "#6a9a4a", c1: "#527d38", rib: 0.1 },
    stem: { woody: "#7a9a5c", green: "#7aa860" },
    flower: { kind: "daisy", color: "#f0ecd4", accent: "#e8d060" },
    extra: { branches: 7 },
  },
  {
    slug: "fennel", name: "Fennel", botanical: "Foeniculum vulgare", system: "Unani",
    ring: "mid", habit: "grass", size: 1.05,
    leaf: { len: 0.75, wid: 0.012, arch: 0.35, c0: "#8ab86e", c1: "#6fa254", rib: 0 },
    stem: { woody: "#7fa860", green: "#8ab86e" },
    flower: { kind: "umbel", color: "#e8d84a", accent: "#e8d84a" },
    extra: { blades: 40, stalks: 6 },
  },
  {
    slug: "mulethi", name: "Mulethi", botanical: "Glycyrrhiza glabra", system: "Unani",
    ring: "mid", habit: "herb", size: 1.05,
    leaf: { len: 0.05, wid: 0.032, tip: 0.95, c0: "#5f8f46", c1: "#4a7536", rib: 0.1 },
    stem: { woody: "#6a5a3c", green: "#5f8048" },
    flower: { kind: "spike", color: "#9a8fc8", accent: "#5a6c42" },
    extra: { branches: 6, pinnate: { leaflets: 5, rachis: 0.16 } },
  },
  {
    slug: "jatamansi", name: "Jatamansi", botanical: "Nardostachys jatamansi", system: "Ayurveda",
    ring: "mid", habit: "herb", size: 0.9,
    leaf: { len: 0.16, wid: 0.028, tip: 0.72, arch: 0.2, c0: "#5a8a4f", c1: "#47713d", rib: 0.12 },
    stem: { woody: "#6a7a4a", green: "#6f9455" },
    flower: { kind: "cluster", color: "#d888b0", accent: "#d888b0" },
    extra: { branches: 3, rosette: true },
  },
  {
    slug: "cardamom", name: "Cardamom", botanical: "Elettaria cardamomum", system: "Ayurveda",
    ring: "mid", habit: "fan", size: 1.15,
    leaf: { len: 0.9, wid: 0.115, tip: 0.66, arch: 0.28, curl: 0.5, fold: 0.24, c0: "#3f7a34", c1: "#4a8a3e", rib: 0.22 },
    stem: { woody: "#6ba24f", green: "#6ba24f" },
    flower: { kind: "daisy", color: "#f5eefc", accent: "#c9a8b8" },
    extra: { blades: 11, basalFlowers: true },
  },
  {
    slug: "arnica", name: "Arnica", botanical: "Arnica montana", system: "Homeopathy",
    ring: "mid", habit: "herb", size: 0.88,
    leaf: { len: 0.13, wid: 0.055, tip: 0.85, c0: "#4f8a4a", c1: "#3d7038", rib: 0.12 },
    stem: { woody: "#5f7a45", green: "#688f50" },
    flower: { kind: "daisy", color: "#f2b21a", accent: "#c9821a" },
    extra: { branches: 2, rosette: true, stalks: 6, bigDaisy: true },
  },

  // -- moved to the outer circle per the garden map --
  {
    slug: "vacha", name: "Vacha", botanical: "Acorus calamus", system: "Ayurveda",
    ring: "outer", habit: "fan", size: 1.0,
    leaf: { len: 0.95, wid: 0.05, tip: 0.5, arch: 0.12, curl: 0.2, fold: 0.1, c0: "#6aa060", c1: "#7ab070", rib: 0.18 },
    stem: { woody: "#6a9a5c", green: "#6a9a5c" },
    flower: { kind: "none", color: "#d8c060", accent: "#d8c060" },
    extra: { blades: 20, upright: 0.85 },
  },
  {
    slug: "lemongrass", name: "Lemongrass", botanical: "Cymbopogon citratus", system: "Siddha",
    ring: "outer", habit: "grass", size: 1.1,
    leaf: { len: 1.05, wid: 0.02, arch: 0.42, c0: "#8bc34a", c1: "#9ccc65", rib: 0.08 },
    stem: { woody: "#a9b86a", green: "#9cba5e" },
    flower: { kind: "none", color: "#cfe08a", accent: "#cfe08a" },
    extra: { blades: 60 },
  },
  {
    slug: "aparijita", name: "Aparajita", botanical: "Clitoria ternatea", system: "Ayurveda",
    ring: "outer", habit: "climber", size: 1.0,
    leaf: { len: 0.075, wid: 0.05, tip: 0.95, c0: "#4f9d5a", c1: "#3d8046", rib: 0.12 },
    stem: { woody: "#5f8a4c", green: "#57a050" },
    flower: { kind: "daisy", color: "#4a5ac8", accent: "#e8ecf8" },
    extra: { turns: 3.8, showy: true, pinnate: { leaflets: 5, rachis: 0.14 } },
  },
  {
    slug: "punarnava", name: "Punarnava", botanical: "Boerhavia diffusa", system: "Ayurveda",
    ring: "outer", habit: "creeper", size: 1.0,
    leaf: { len: 0.06, wid: 0.05, tip: 1.2, c0: "#4f8f45", c1: "#3d7536", rib: 0.1 },
    stem: { woody: "#8a5a5a", green: "#6f9450" }, // reddish runners — its signature
    flower: { kind: "cluster", color: "#d878a8", accent: "#d878a8" },
    extra: { runners: 11 },
  },

  // ---------------- outer beds (across the lake) — the tree line ----------------
  {
    slug: "neem", name: "Neem", botanical: "Azadirachta indica", system: "Unani",
    ring: "outer", habit: "sapling", size: 1.2,
    leaf: { len: 0.075, wid: 0.024, tip: 0.7, serr: 0.55, teeth: 9, curl: 0.35, c0: "#2e5322", c1: "#41702e", rib: 0.16 },
    stem: { woody: "#5c4632", green: "#5f7a45" },
    flower: { kind: "cluster", color: "#eae0c8", accent: "#eae0c8" },
    extra: { pinnate: { leaflets: 9, rachis: 0.24 } },
  },
  {
    slug: "amla", name: "Amla", botanical: "Phyllanthus emblica", system: "Ayurveda",
    ring: "outer", habit: "sapling", size: 1.1,
    leaf: { len: 0.035, wid: 0.011, tip: 0.8, c0: "#5f9c46", c1: "#4a8038", rib: 0 },
    stem: { woody: "#6a5240", green: "#6f8f4c" },
    flower: { kind: "fruit", color: "#c8d87a", accent: "#c8d87a" },
    extra: { pinnate: { leaflets: 13, rachis: 0.2 }, fruit: { r: 0.028, n: 9 } },
  },
  {
    slug: "arjuna", name: "Arjuna", botanical: "Terminalia arjuna", system: "Ayurveda",
    ring: "outer", habit: "sapling", size: 1.25,
    leaf: { len: 0.12, wid: 0.045, tip: 0.85, c0: "#54803c", c1: "#3f6b2e", rib: 0.16 },
    stem: { woody: "#8a8072", green: "#6f8a50" }, // pale smooth bark — arjuna's signature
    flower: { kind: "cluster", color: "#e8e4c0", accent: "#e8e4c0" },
  },
  {
    slug: "bael", name: "Bael", botanical: "Aegle marmelos", system: "Ayurveda",
    ring: "outer", habit: "sapling", size: 1.1,
    leaf: { len: 0.09, wid: 0.045, tip: 0.9, c0: "#3f8a4a", c1: "#2f6b38", rib: 0.14 },
    stem: { woody: "#5f4a36", green: "#5f8048" },
    flower: { kind: "fruit", color: "#b8c46a", accent: "#b8c46a" },
    extra: { fruit: { r: 0.07, n: 3 } },
  },
  {
    slug: "clove", name: "Clove", botanical: "Syzygium aromaticum", system: "Ayurveda",
    ring: "outer", habit: "sapling", size: 1.0,
    leaf: { len: 0.1, wid: 0.038, tip: 0.85, curl: 0.15, c0: "#3f6b34", c1: "#2e5528", rib: 0.22 }, // glossy dark
    stem: { woody: "#5a4433", green: "#587a42" },
    flower: { kind: "fruit", color: "#d06a4a", accent: "#c9532f" }, // red clove buds
    extra: { fruit: { r: 0.014, n: 18 } },
  },
  {
    slug: "black-pepper", name: "Black Pepper", botanical: "Piper nigrum", system: "Siddha",
    ring: "outer", habit: "climber", size: 1.05,
    leaf: { len: 0.13, wid: 0.1, lobe: 0.55, fold: 0.2, c0: "#3f8a3f", c1: "#2e6b30", rib: 0.22 },
    stem: { woody: "#6a5a44", green: "#4f7a3c" },
    flower: { kind: "drupe", color: "#7aa84a", accent: "#5f8f3a" },
    extra: { turns: 3.0 },
  },
  {
    slug: "haritaki", name: "Haritaki", botanical: "Terminalia chebula", system: "Ayurveda",
    ring: "outer", habit: "sapling", size: 1.15,
    leaf: { len: 0.11, wid: 0.05, tip: 0.9, c0: "#4f7f38", c1: "#3d682c", rib: 0.14 },
    stem: { woody: "#5f4c38", green: "#5f8046" },
    flower: { kind: "fruit", color: "#8a9a4a", accent: "#8a9a4a" },
    extra: { fruit: { r: 0.03, n: 7 } },
  },
  {
    slug: "bibhitaki", name: "Bibhitaki", botanical: "Terminalia bellirica", system: "Ayurveda",
    ring: "outer", habit: "sapling", size: 1.15,
    leaf: { len: 0.13, wid: 0.07, tip: 1.0, c0: "#4a7a36", c1: "#38622a", rib: 0.14 },
    stem: { woody: "#665040", green: "#5c7c44" },
    flower: { kind: "fruit", color: "#9a8a5a", accent: "#9a8a5a" },
    extra: { fruit: { r: 0.026, n: 8, tuft: true } },
  },

  // -- moved to the outer circle per the garden map --
  {
    slug: "gokshura", name: "Gokshura", botanical: "Tribulus terrestris", system: "Siddha",
    ring: "outer", habit: "creeper", size: 1.05,
    leaf: { len: 0.035, wid: 0.016, tip: 0.9, c0: "#5f9048", c1: "#4a7838", rib: 0 },
    stem: { woody: "#7a6a4a", green: "#6f8a4c" },
    flower: { kind: "daisy", color: "#e8c83a", accent: "#c9a42a" },
    extra: { runners: 13, pinnate: { leaflets: 8, rachis: 0.09 } },
  },
  {
    slug: "manjistha", name: "Manjistha", botanical: "Rubia cordifolia", system: "Ayurveda",
    ring: "outer", habit: "climber", size: 1.0,
    leaf: { len: 0.085, wid: 0.055, lobe: 0.5, tip: 0.8, c0: "#4a8a3f", c1: "#376b2e", rib: 0.16 },
    stem: { woody: "#8a5a48", green: "#5f8a44" }, // madder-red stems
    flower: { kind: "cluster", color: "#e8e0c0", accent: "#e8e0c0" },
    extra: { turns: 3.6, whorled: true },
  },
  {
    slug: "gudmar", name: "Gudmar", botanical: "Gymnema sylvestre", system: "Ayurveda",
    ring: "outer", habit: "climber", size: 1.0,
    leaf: { len: 0.09, wid: 0.055, tip: 0.95, c0: "#4f8a44", c1: "#3c7034", rib: 0.14 },
    stem: { woody: "#6f5f48", green: "#567a40" },
    flower: { kind: "cluster", color: "#e0d070", accent: "#e0d070" },
    extra: { turns: 3.2 },
  },
  {
    slug: "shallaki", name: "Shallaki", botanical: "Boswellia serrata", system: "Ayurveda",
    ring: "outer", habit: "sapling", size: 1.1,
    leaf: { len: 0.05, wid: 0.02, tip: 0.8, serr: 0.5, teeth: 7, c0: "#6a9a5a", c1: "#527d44", rib: 0.1 },
    stem: { woody: "#8a7a62", green: "#6f8a52" }, // papery pale bark
    flower: { kind: "cluster", color: "#e8d9b0", accent: "#e8d9b0" },
    extra: { pinnate: { leaflets: 11, rachis: 0.18 } },
  },
];

export const SYSTEM_COLOR = {
  Ayurveda: "#d8a13a",
  Unani: "#5aa0c0",
  Siddha: "#7fae5e",
  Homeopathy: "#c07ac0",
  Yoga: "#d0895a",
};
