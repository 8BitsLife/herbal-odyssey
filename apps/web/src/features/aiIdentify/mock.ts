export const identifyPlantSteps = [
  "Upload or capture a plant image",
  "Run visual similarity and species classification",
  "Show likely matches with confidence and caution",
] as const;

export const identifyPlantMatches = [
  { name: "Tulsi", confidence: "92%" },
  { name: "Neem", confidence: "81%" },
  { name: "Brahmi", confidence: "63%" },
] as const;
