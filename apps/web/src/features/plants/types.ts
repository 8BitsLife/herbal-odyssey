export type SystemName =
  | "Ayurveda"
  | "Yoga"
  | "Unani"
  | "Siddha"
  | "Homeopathy";

export type SystemUsage = {
  name: SystemName;
  preparation: string;
  description: string;
  confidenceLabel: "Foundational" | "Common" | "Emerging";
};

export type Plant = {
  id: string;
  slug: string;
  commonName: string;
  botanicalName: string;
  primarySystem: SystemName;
  summary: string;
  image?: string;
  uses: string[];
  ailments: string[];
  habitatStates: string[];
  systems: SystemUsage[];
  safetyNote: string;
  citations: string[];
  heroMetric: string;
};
