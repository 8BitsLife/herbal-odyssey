export type ComparisonDetail = {
  philosophy: string;
  remedy: string;
  preparation: string;
  confidence: "Foundational" | "Common" | "Emerging";
  linkedPlantSlug?: string;
};

export type AilmentComparison = {
  id: string;
  name: string;
  description: string;
  systems: {
    Ayurveda: ComparisonDetail;
    Yoga: ComparisonDetail;
    Unani: ComparisonDetail;
    Siddha: ComparisonDetail;
    Homeopathy: ComparisonDetail;
  };
};

export const ailmentComparisons: AilmentComparison[] = [
  {
    id: "joint-pain",
    name: "Joint Pain & Stiffness",
    description: "Compare how different AYUSH traditions treat joint discomfort, inflammation, and stiffness.",
    systems: {
      Ayurveda: {
        philosophy: "Vata dosha imbalance. Accumulation of toxins (Ama) in the joints.",
        remedy: "Shallaki (Boswellia)",
        preparation: "Resin extract tablets or Guggulu formulations.",
        confidence: "Foundational",
        linkedPlantSlug: "shallaki",
      },
      Yoga: {
        philosophy: "Blockage in energy pathways (Prana Vayu). Physical stiffness.",
        remedy: "Sukshma Vyayama",
        preparation: "Micro-joint movements and restorative poses like Pawanmuktasana.",
        confidence: "Foundational",
      },
      Unani: {
        philosophy: "Imbalance of humors (Phlegmatic/Sanguine), causing damp soreness.",
        remedy: "Suranjan (Colchicum) / Oil massage",
        preparation: "Traditional herbal poultice and warm oil liniments.",
        confidence: "Common",
      },
      Siddha: {
        philosophy: "Vatham derangement leading to excessive dryness in bones and cartilage.",
        remedy: "Purified Shallaki resin",
        preparation: "Vatha-reducing internal oils and external leaf-packs.",
        confidence: "Foundational",
        linkedPlantSlug: "shallaki",
      },
      Homeopathy: {
        philosophy: "Vital force disturbance manifesting as localized muscle or joint trauma.",
        remedy: "Arnica Montana",
        preparation: "Mother tincture compresses or ultra-diluted pills (30C).",
        confidence: "Foundational",
        linkedPlantSlug: "arnica",
      },
    },
  },
  {
    id: "respiratory",
    name: "Respiratory Congestion & Cough",
    description: "Discover cross-system interpretations for chest tightness, phlegm, and colds.",
    systems: {
      Ayurveda: {
        philosophy: "Kapha dosha aggravation. Weak digestive fire leading to chest congestion.",
        remedy: "Tulsi (Holy Basil)",
        preparation: "Fresh leaf tea with honey, or herbal decoction (Kadha).",
        confidence: "Foundational",
        linkedPlantSlug: "tulsi",
      },
      Yoga: {
        philosophy: "Blocked breathing passages and lack of vital capacity.",
        remedy: "Kapalabhati & Neti",
        preparation: "Saline nasal rinse followed by active bellows-breath purification.",
        confidence: "Foundational",
      },
      Unani: {
        philosophy: "Excess of cold/damp humors in chest tissues.",
        remedy: "Amla (Amlaj) / Zufa",
        preparation: "Fruit conserve (Jawarish-e-Amla) or herbal syrups.",
        confidence: "Foundational",
        linkedPlantSlug: "amla",
      },
      Siddha: {
        philosophy: "Kabham imbalance causing accumulation of fluid in respiratory nodes.",
        remedy: "Tulsi leaf infusion",
        preparation: "Decoction with black pepper and ginger.",
        confidence: "Foundational",
        linkedPlantSlug: "tulsi",
      },
      Homeopathy: {
        philosophy: "Symptom similarity matching acute wet coughs and throat tickles.",
        remedy: "Antimonium Tartaricum / Tulsi extract",
        preparation: "Diluted homeopathic drops matching specific cough triggers.",
        confidence: "Common",
        linkedPlantSlug: "tulsi",
      },
    },
  },
  {
    id: "stress-fatigue",
    name: "Stress, Sleep & Mental Fatigue",
    description: "How each tradition restores stamina, calms the mind, and regulates sleep cycle.",
    systems: {
      Ayurveda: {
        philosophy: "Vata depletion causing hyper-excitation, anxiety, and sleep loss.",
        remedy: "Ashwagandha / Brahmi",
        preparation: "Warm milk decoction taken at bedtime.",
        confidence: "Foundational",
        linkedPlantSlug: "ashwagandha",
      },
      Yoga: {
        philosophy: "Overactive fluctuations of the mind (Chitta Vritti).",
        remedy: "Yoganidra & Pranayama",
        preparation: "Guided psychic sleep and slow alternate-nostril breathing (Nadi Shodhana).",
        confidence: "Foundational",
      },
      Unani: {
        philosophy: "Mental weakness (Dof-e-Dimagh) due to dryness in humors.",
        remedy: "Amla Fruit jam",
        preparation: "Chyawanprash-like conserve (Khamira Gaozaban / Jawarish).",
        confidence: "Foundational",
        linkedPlantSlug: "amla",
      },
      Siddha: {
        philosophy: "Derangement of Vali (Air element) leading to somatic exhaustion.",
        remedy: "Ashwagandha tonic",
        preparation: "Decoction fortified with regional raw sugar.",
        confidence: "Common",
        linkedPlantSlug: "ashwagandha",
      },
      Homeopathy: {
        philosophy: "Brain fag and nervous exhaustion matching over-studying or anxiety.",
        remedy: "Brahmi Mother Tincture",
        preparation: "Standardized micro-doses in pure water.",
        confidence: "Emerging",
        linkedPlantSlug: "brahmi",
      },
    },
  },
  {
    id: "skin-purification",
    name: "Skin Irritation & Purification",
    description: "Compare systemic cleansing methods for redness, itching, and blemishes.",
    systems: {
      Ayurveda: {
        philosophy: "Pitta dosha heat manifesting as blood impurities and skin irritation.",
        remedy: "Neem (Margosa)",
        preparation: "Bitter leaf juice or local leaf paste application.",
        confidence: "Foundational",
        linkedPlantSlug: "neem",
      },
      Yoga: {
        philosophy: "Excessive heat (Usna) inside the digestive and respiratory layers.",
        remedy: "Sitali Pranayama",
        preparation: "Cooling breath technique done by rolling the tongue.",
        confidence: "Common",
      },
      Unani: {
        philosophy: "Impurities in blood (Fasad-ud-Dam) causing eruptions.",
        remedy: "Neem leaf infusion",
        preparation: "Decoction of leaves taken early morning.",
        confidence: "Foundational",
        linkedPlantSlug: "neem",
      },
      Siddha: {
        philosophy: "Azhal (Pitta) imbalance leading to dry/hot scales or itching.",
        remedy: "Neem bark oil",
        preparation: "Infused coconut oils or paste with turmeric.",
        confidence: "Foundational",
        linkedPlantSlug: "neem",
      },
      Homeopathy: {
        philosophy: "Skin eruptions expressing internal constitutional imbalances.",
        remedy: "Sulphur / Neem tincture",
        preparation: "Highly potentized globules addressing dermatological itch.",
        confidence: "Common",
        linkedPlantSlug: "neem",
      },
    },
  },
];
