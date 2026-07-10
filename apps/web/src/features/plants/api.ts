import type { Plant } from "@/features/plants/types";

const mockPlants: Plant[] = [
  {
    id: "1",
    slug: "tulsi",
    commonName: "Tulsi",
    botanicalName: "Ocimum tenuiflorum",
    primarySystem: "Ayurveda",
    image: "/plants/tulsi.jpeg",
    summary:
      "A foundational herb in many households, often associated with respiratory wellness and daily immunity rituals.",
    uses: ["Immunity", "Respiratory support", "Stress balance"],
    ailments: ["Cold", "Cough", "Fatigue"],
    habitatStates: ["Uttar Pradesh", "Maharashtra", "Tamil Nadu", "Kerala"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Leaf infusion",
        description:
          "Used in herbal teas and decoctions to support respiratory comfort and resilience.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Yoga",
        preparation: "Wellness routine",
        description:
          "Integrated into daily routines emphasizing breath, calm, and restorative habits.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Use with caution alongside medication plans or during pregnancy without professional guidance.",
    citations: ["CCRAS", "NMPB"],
    heroMetric: "Respiratory staple",
  },
  {
    id: "2",
    slug: "ashwagandha",
    commonName: "Ashwagandha",
    botanicalName: "Withania somnifera",
    primarySystem: "Ayurveda",
    image: "/plants/ashwagandha.jpeg",
    summary:
      "A widely recognized adaptogenic herb associated with stress support, vitality, and restorative care.",
    uses: ["Adaptogen", "Recovery", "Sleep support"],
    ailments: ["Stress", "Weakness", "Insomnia"],
    habitatStates: ["Rajasthan", "Madhya Pradesh", "Punjab"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Powder with milk",
        description:
          "Featured in strengthening regimens aimed at energy, recovery, and long-term balance.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Fortified tonic",
        description:
          "Used in broader restorative contexts where stamina and system regulation are prioritized.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Not a replacement for clinical care, especially in endocrine or autoimmune conditions.",
    citations: ["AYUSH Research Portal", "Pharmacopoeia"],
    heroMetric: "Adaptogen icon",
  },
  {
    id: "3",
    slug: "neem",
    commonName: "Neem",
    botanicalName: "Azadirachta indica",
    primarySystem: "Unani",
    image: "/plants/neem.jpeg",
    summary:
      "Known for bitter principles and often discussed in relation to skin care, cleansing, and seasonal routines.",
    uses: ["Skin wellness", "Oral care", "Purification"],
    ailments: ["Skin irritation", "Dental care", "Fever"],
    habitatStates: ["Gujarat", "Delhi", "Andhra Pradesh", "West Bengal"],
    systems: [
      {
        name: "Unani",
        preparation: "Leaf paste",
        description:
          "Applied or prescribed in contexts focused on skin balance and purification.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Ayurveda",
        preparation: "Decoction",
        description:
          "Included where bitter, cooling, and cleansing properties are emphasized.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Concentrated use should be handled carefully, especially for children.",
    citations: ["CCRUM", "National Medicinal Plants Board"],
    heroMetric: "Skin wellness classic",
  },
  {
    id: "4",
    slug: "brahmi",
    commonName: "Brahmi",
    botanicalName: "Bacopa monnieri",
    primarySystem: "Ayurveda",
    image: "/plants/brahmi.jpeg",
    summary:
      "An herb frequently discussed in the context of memory, focus, and calm cognitive support.",
    uses: ["Memory support", "Focus", "Calm"],
    ailments: ["Brain fog", "Stress", "Concentration"],
    habitatStates: ["West Bengal", "Assam", "Karnataka", "Odisha"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Medicated ghee",
        description:
          "Used where memory, learning support, and cooling nourishment are prioritized.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Homeopathy",
        preparation: "Mother tincture context",
        description:
          "Relevant as part of broader mind-body support discussions in integrative settings.",
        confidenceLabel: "Emerging",
      },
    ],
    safetyNote: "Form and dose matter, especially when used alongside sedatives or cognitive supplements.",
    citations: ["CCRAS", "Materia Medica summaries"],
    heroMetric: "Cognitive support",
  },
  {
    id: "5",
    slug: "shallaki",
    commonName: "Shallaki",
    botanicalName: "Boswellia serrata",
    primarySystem: "Ayurveda",
    image: "/plants/shallaki.jpeg",
    summary:
      "A resin extract widely praised in AYUSH systems for soothing joints, supporting mobility, and clearing physical pathways.",
    uses: ["Joint mobility", "Anti-inflammatory", "Bone health"],
    ailments: ["Joint pain", "Stiffness", "Swelling"],
    habitatStates: ["Madhya Pradesh", "Gujarat", "Rajasthan"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Resin extract",
        description:
          "Used to manage Vata imbalances affecting joint ease and physical comfort.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Purified resin",
        description:
          "Included in vatha-related formulations to reduce soreness and heat in limbs.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "May cause mild gastrointestinal discomfort. Consult during pregnancy.",
    citations: ["CCRAS Portal", "Siddha Pharmacopoeia"],
    heroMetric: "Joint mobility leader",
  },
  {
    id: "6",
    slug: "amla",
    commonName: "Amla",
    botanicalName: "Phyllanthus emblica",
    primarySystem: "Ayurveda",
    image: "/plants/amla.jpeg",
    summary:
      "A rich source of Vitamin C and antioxidants, valued for cellular rejuvenation, digestion, and seasonal resilience.",
    uses: ["Immunity booster", "Digestion support", "Antioxidant"],
    ailments: ["Fatigue", "Cough", "Indigestion"],
    habitatStates: ["Uttar Pradesh", "Tamil Nadu", "Karnataka"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Fruit powder (Churna)",
        description:
          "A core part of Triphala and Chyawanprash, balancing all three doshas (Vata, Pitta, Kapha).",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Jam (Jawarish-e-Amla)",
        description:
          "Used as a digestive and brain tonic under the traditional name Amlaj.",
        confidenceLabel: "Foundational",
      },
    ],
    safetyNote: "Highly acidic; consume with food if suffering from active hyperacidity.",
    citations: ["AYUSH Research Portal", "National Formulary of Unani Medicine"],
    heroMetric: "Rejuvenation king",
  },
  {
    id: "7",
    slug: "arnica",
    commonName: "Arnica",
    botanicalName: "Arnica montana",
    primarySystem: "Homeopathy",
    image: "/plants/arnica.jpeg",
    summary:
      "A mountain herb that forms the bedrock of homeopathic trauma care, muscle soreness, and joint relief.",
    uses: ["Muscle recovery", "Bruise care", "Joint relief"],
    ailments: ["Joint pain", "Muscle ache", "Swelling"],
    habitatStates: ["Himachal Pradesh", "Uttarakhand"],
    systems: [
      {
        name: "Homeopathy",
        preparation: "Mother tincture / 30C Dilutions",
        description:
          "Highly diluted preparations targeting bruise soreness, shock, and inflammatory joint states.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Infused external oil",
        description:
          "Adapted in modern integrative Siddha practice for external massage on inflamed joints.",
        confidenceLabel: "Emerging",
      },
    ],
    safetyNote: "Pure Arnica plant should not be ingested directly or applied to broken skin due to toxicity.",
    citations: ["Homeopathic Materia Medica", "Integrative Siddha Guides"],
    heroMetric: "Trauma care staple",
  },
  {
    id: "8",
    slug: "giloy",
    commonName: "Giloy",
    botanicalName: "Tinospora cordifolia",
    primarySystem: "Ayurveda",
    image: "/plants/giloy.jpeg",
    summary:
      "A climbing shrub called 'Amrita' (the root of immortality), widely used to build immunity and settle recurrent, low-grade fevers.",
    uses: ["Immunity", "Fever recovery", "Adaptogen"],
    ailments: ["Fever", "Fatigue", "Low immunity"],
    habitatStates: ["Uttar Pradesh", "Madhya Pradesh", "Bihar", "Maharashtra"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Stem decoction or Satva",
        description:
          "The fresh stem is boiled into a bitter decoction (Kashaya), used to strengthen immunity and clear residual fevers.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Gilo infusion",
        description:
          "Known as Gilo, it is used as a general tonic and to balance heat during convalescence.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "May lower blood sugar; use cautiously with diabetes medication or autoimmune conditions.",
    citations: ["CCRAS", "AYUSH Research Portal"],
    heroMetric: "Immunity climber",
  },
  {
    id: "9",
    slug: "aloe-vera",
    commonName: "Aloe Vera",
    botanicalName: "Aloe barbadensis miller",
    primarySystem: "Ayurveda",
    image: "/plants/aloe-vera.jpeg",
    summary:
      "A succulent whose cooling inner gel is turned to for burns, skin repair, and gentle digestive support.",
    uses: ["Skin healing", "Cooling", "Digestion support"],
    ailments: ["Burns", "Skin irritation", "Constipation"],
    habitatStates: ["Rajasthan", "Gujarat", "Tamil Nadu", "Maharashtra"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Fresh leaf gel or juice",
        description:
          "Called Kumari, the clear gel is applied for burns and taken in small amounts as a cooling digestive.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Sibr (dried extract)",
        description:
          "The bitter latex extract is used traditionally as a liver stimulant and mild purgative.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "The yellow leaf latex is a strong laxative; avoid internal use during pregnancy.",
    citations: ["National Medicinal Plants Board", "CCRUM"],
    heroMetric: "Cooling skin gel",
  },
  {
    id: "10",
    slug: "ginger",
    commonName: "Ginger",
    botanicalName: "Zingiber officinale",
    primarySystem: "Ayurveda",
    image: "/plants/ginger.jpeg",
    summary:
      "A warming kitchen rhizome and classic remedy for sluggish digestion, nausea, and the early chill of a cold.",
    uses: ["Digestion", "Nausea relief", "Anti-inflammatory"],
    ailments: ["Indigestion", "Nausea", "Cold"],
    habitatStates: ["Kerala", "Karnataka", "Meghalaya", "Sikkim"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Fresh (Adraka) or dried (Shunthi)",
        description:
          "Fresh ginger kindles digestive fire (Agni); dried ginger powder is used in formulations for cold and Ama.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Zanjabeel",
        description:
          "Used to warm the stomach, ease nausea, and support digestion in cold, damp temperaments.",
        confidenceLabel: "Foundational",
      },
    ],
    safetyNote: "High doses may interact with blood thinners; use cautiously with gallstones.",
    citations: ["CCRAS", "National Formulary of Unani Medicine"],
    heroMetric: "Digestive warmer",
  },
  {
    id: "11",
    slug: "bhringraj",
    commonName: "Bhringraj",
    botanicalName: "Eclipta prostrata",
    primarySystem: "Ayurveda",
    image: "/plants/bhringraj.jpeg",
    summary:
      "The 'king of hair', a marshland herb prized for hair growth, scalp health, and traditional liver support.",
    uses: ["Hair growth", "Scalp health", "Liver support"],
    ailments: ["Hair fall", "Premature greying", "Liver strain"],
    habitatStates: ["West Bengal", "Assam", "Kerala", "Tamil Nadu"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Medicated hair oil or leaf juice",
        description:
          "Bhringraj oil is massaged into the scalp to encourage growth; the juice is used in Rasayana liver tonics.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Karisalankanni preparations",
        description:
          "A revered Siddha liver and hair herb, taken as fresh juice or ghee-based formulations.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Generally well tolerated; may cause a cooling sensation or chills in excess.",
    citations: ["CCRAS", "Siddha Pharmacopoeia"],
    heroMetric: "King of hair",
  },
  {
    id: "12",
    slug: "bael",
    commonName: "Bael",
    botanicalName: "Aegle marmelos",
    primarySystem: "Ayurveda",
    image: "/plants/bael.jpeg",
    summary:
      "A sacred fruit tree whose pulp is a time-honoured remedy for diarrhoea, dysentery, and overall gut health.",
    uses: ["Gut health", "Diarrhoea relief", "Digestion"],
    ailments: ["Diarrhoea", "Dysentery", "Indigestion"],
    habitatStates: ["Uttar Pradesh", "Madhya Pradesh", "Bihar", "Maharashtra"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Ripe pulp or unripe fruit powder",
        description:
          "Called Bilva, the unripe fruit (Bilva phala) binds the gut in dysentery; ripe pulp soothes digestion.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Vilvam fruit sherbet",
        description:
          "Used as a cooling digestive drink and to control loose motions and intestinal heat.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Excessive intake may cause constipation or a sense of heaviness.",
    citations: ["CCRAS", "National Medicinal Plants Board"],
    heroMetric: "Gut-soothing fruit",
  },
  {
    id: "13",
    slug: "lemongrass",
    commonName: "Lemongrass",
    botanicalName: "Cymbopogon citratus",
    primarySystem: "Ayurveda",
    image: "/plants/lemongrass.jpeg",
    summary:
      "An aromatic grass brewed into a citrusy tea to calm the mind, ease digestion, and cool low fevers.",
    uses: ["Calming", "Digestion", "Aromatic tea"],
    ailments: ["Anxiety", "Indigestion", "Fever"],
    habitatStates: ["Kerala", "Karnataka", "Maharashtra", "Assam"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Leaf infusion or essential oil",
        description:
          "The leaves are steeped as a calming, digestive tea; the essential oil is used in aromatic and topical therapies.",
        confidenceLabel: "Common",
      },
      {
        name: "Siddha",
        preparation: "Vasanapul decoction",
        description:
          "Used as a fragrant cooling drink to relieve restlessness and support digestion.",
        confidenceLabel: "Emerging",
      },
    ],
    safetyNote: "Concentrated essential oil must be diluted; use cautiously during pregnancy.",
    citations: ["National Medicinal Plants Board", "Siddha Central Research"],
    heroMetric: "Aromatic calmer",
  },
  {
    id: "14",
    slug: "turmeric",
    commonName: "Turmeric",
    botanicalName: "Curcuma longa",
    primarySystem: "Ayurveda",
    image: "/plants/turmeric.jpeg",
    summary:
      "The golden rhizome (Haridra) at the heart of Indian kitchens and medicine — prized for calming inflammation, healing skin, and purifying the blood.",
    uses: ["Anti-inflammatory", "Skin health", "Immunity"],
    ailments: ["Inflammation", "Skin irritation", "Wounds"],
    habitatStates: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Maharashtra"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Rhizome powder or paste",
        description:
          "Haridra is a classic blood purifier and Kapha balancer, taken with warm milk or applied as a paste for skin and wounds.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Zard Chob decoction",
        description:
          "Used to cleanse the blood, support the liver, and soothe inflammatory skin conditions.",
        confidenceLabel: "Foundational",
      },
    ],
    safetyNote: "Very high or concentrated doses may interact with blood thinners; use culinary amounts freely.",
    citations: ["CCRAS", "AYUSH Research Portal"],
    heroMetric: "Golden anti-inflammatory",
  },
  {
    id: "15",
    slug: "arjuna",
    commonName: "Arjuna",
    botanicalName: "Terminalia arjuna",
    primarySystem: "Ayurveda",
    image: "/plants/arjuna.jpeg",
    summary:
      "A tall riverbank tree whose bark is Ayurveda's foremost heart tonic, long used to strengthen the cardiac muscle and steady circulation.",
    uses: ["Heart health", "Circulation", "Cardiac tonic"],
    ailments: ["Palpitations", "High blood pressure", "Fatigue"],
    habitatStates: ["Madhya Pradesh", "Bihar", "Maharashtra", "West Bengal"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Bark decoction (Arjuna kshirapaka)",
        description:
          "The bark is boiled in milk or water as a Hridya (cardiac) Rasayana to tone the heart and balance Pitta-Kapha.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Marudham bark powder",
        description:
          "Used in cardiac and circulatory formulations to support stamina and heart function.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Not a substitute for cardiac care; consult a professional if on heart or blood-pressure medication.",
    citations: ["CCRAS", "Siddha Pharmacopoeia"],
    heroMetric: "Heart-strengthening bark",
  },
  {
    id: "16",
    slug: "black-pepper",
    commonName: "Black Pepper",
    botanicalName: "Piper nigrum",
    primarySystem: "Ayurveda",
    image: "/plants/black-pepper.jpeg",
    summary:
      "The 'king of spices' (Maricha) — a pungent climbing vine used to kindle digestion, clear the chest, and help the body absorb other herbs.",
    uses: ["Digestion", "Respiratory support", "Absorption enhancer"],
    ailments: ["Indigestion", "Cough", "Cold"],
    habitatStates: ["Kerala", "Karnataka", "Tamil Nadu"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Part of Trikatu powder",
        description:
          "One of the three pungents in Trikatu, it stokes digestive fire (Agni) and enhances the potency of other medicines.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Filfil Siyah",
        description:
          "Used to warm the stomach, relieve cold-damp coughs, and aid digestion.",
        confidenceLabel: "Foundational",
      },
    ],
    safetyNote: "Excess may aggravate hyperacidity or gastric irritation.",
    citations: ["CCRAS", "National Formulary of Unani Medicine"],
    heroMetric: "King of spices",
  },
  {
    id: "17",
    slug: "cardamom",
    commonName: "Cardamom",
    botanicalName: "Elettaria cardamomum",
    primarySystem: "Ayurveda",
    image: "/plants/cardamom.jpeg",
    summary:
      "The aromatic 'queen of spices' (Ela) — fragrant green pods that settle digestion, sweeten the breath, and calm nausea.",
    uses: ["Digestion", "Breath freshener", "Nausea relief"],
    ailments: ["Indigestion", "Nausea", "Bad breath"],
    habitatStates: ["Kerala", "Karnataka", "Tamil Nadu"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Seed or whole pod",
        description:
          "Ela balances all three doshas, easing bloating and nausea and adding aroma to digestive formulations.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Heel Khurd infusion",
        description:
          "Used as a stomachic and cardiac tonic, and to freshen the mouth and aid digestion.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Generally very safe in culinary and moderate medicinal amounts.",
    citations: ["CCRAS", "AYUSH Research Portal"],
    heroMetric: "Queen of spices",
  },
  {
    id: "18",
    slug: "clove",
    commonName: "Clove",
    botanicalName: "Syzygium aromaticum",
    primarySystem: "Ayurveda",
    image: "/plants/clove.jpeg",
    summary:
      "Dried aromatic flower buds (Lavanga) famous for numbing toothache, warming digestion, and their strong antimicrobial oil.",
    uses: ["Dental care", "Digestion", "Antimicrobial"],
    ailments: ["Toothache", "Cough", "Indigestion"],
    habitatStates: ["Kerala", "Tamil Nadu", "Karnataka"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Bud or clove oil",
        description:
          "Lavanga is applied for toothache and used in formulations for cough and weak digestion, balancing Kapha.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Qaranfal",
        description:
          "Valued as an aromatic stimulant and analgesic, especially for oral and digestive complaints.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Clove oil is potent — dilute before use and avoid swallowing large amounts.",
    citations: ["CCRAS", "National Formulary of Unani Medicine"],
    heroMetric: "Toothache soother",
  },
  {
    id: "19",
    slug: "fennel",
    commonName: "Fennel",
    botanicalName: "Foeniculum vulgare",
    primarySystem: "Ayurveda",
    image: "/plants/fennel.jpeg",
    summary:
      "Sweet, cooling seeds (Saunf) chewed after meals across India to ease bloating, cool acidity, and freshen the mouth.",
    uses: ["Digestion", "Cooling", "Freshens breath"],
    ailments: ["Bloating", "Indigestion", "Acidity"],
    habitatStates: ["Rajasthan", "Gujarat", "Uttar Pradesh", "Madhya Pradesh"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Seed or seed water",
        description:
          "Mishreya is a cooling digestive that soothes Pitta, relieves gas, and is safe as an everyday after-meal seed.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Badiyan infusion",
        description:
          "Used as a carminative and mild diuretic, easing digestion and supporting lactation.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Safe in culinary amounts; use concentrated extracts moderately.",
    citations: ["CCRAS", "National Medicinal Plants Board"],
    heroMetric: "Cooling digestive seed",
  },
  {
    id: "20",
    slug: "fenugreek",
    commonName: "Fenugreek",
    botanicalName: "Trigonella foenum-graecum",
    primarySystem: "Ayurveda",
    image: "/plants/fenugreek.jpeg",
    summary:
      "Bitter golden seeds (Methi) traditionally used to steady blood sugar, warm digestion, and ease joint stiffness.",
    uses: ["Blood sugar support", "Digestion", "Joint comfort"],
    ailments: ["Diabetes", "Indigestion", "Joint pain"],
    habitatStates: ["Rajasthan", "Madhya Pradesh", "Gujarat", "Uttar Pradesh"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Soaked seeds or powder",
        description:
          "Methika balances Vata and Kapha, supports healthy sugar metabolism, and is used for digestion and joint ease.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Hulba decoction",
        description:
          "Used as a warming digestive and to soothe inflammation and support metabolic balance.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "May lower blood sugar; use cautiously with diabetes medication and in pregnancy.",
    citations: ["CCRAS", "AYUSH Research Portal"],
    heroMetric: "Blood-sugar seed",
  },
  {
    id: "21",
    slug: "hing",
    commonName: "Hing (Asafoetida)",
    botanicalName: "Ferula assa-foetida",
    primarySystem: "Ayurveda",
    image: "/plants/hing.jpeg",
    summary:
      "A pungent resin (Hingu) with a powerful aroma, used in a pinch to banish bloating, gas, and colicky digestive discomfort.",
    uses: ["Digestion", "Anti-flatulent", "Respiratory support"],
    ailments: ["Bloating", "Gas", "Colic"],
    habitatStates: ["Jammu & Kashmir", "Himachal Pradesh", "Punjab"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Resin, fried in ghee",
        description:
          "Hingu strongly pacifies Vata and Kapha, relieving gas and colic; a tiny amount is tempered in ghee before use.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Hilteet",
        description:
          "Used as a carminative and antispasmodic for digestive and respiratory complaints.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Very strong — use only in small amounts; caution during pregnancy and with high acidity.",
    citations: ["CCRAS", "National Formulary of Unani Medicine"],
    heroMetric: "Anti-bloating resin",
  },
  {
    id: "22",
    slug: "aparijita",
    commonName: "Aparajita",
    botanicalName: "Clitoria ternatea",
    primarySystem: "Ayurveda",
    image: "/plants/aparijita.jpeg",
    summary:
      "The deep-blue butterfly-pea flower, a Medhya (brain) herb used to sharpen memory, calm the mind, and colour herbal teas.",
    uses: ["Memory support", "Calming", "Brain tonic"],
    ailments: ["Anxiety", "Brain fog", "Stress"],
    habitatStates: ["West Bengal", "Kerala", "Maharashtra", "Tamil Nadu"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Flower or root",
        description:
          "Aparajita is a Medhya Rasayana used to support memory, intellect, and a calm nervous system.",
        confidenceLabel: "Common",
      },
      {
        name: "Siddha",
        preparation: "Sangu pushpam infusion",
        description:
          "The blue flower is brewed as a calming, cooling tea and used in nervine formulations.",
        confidenceLabel: "Emerging",
      },
    ],
    safetyNote: "Generally well tolerated; use cautiously in pregnancy without guidance.",
    citations: ["CCRAS", "Siddha Central Research"],
    heroMetric: "Blue memory flower",
  },
  {
    id: "23",
    slug: "vacha",
    commonName: "Vacha (Sweet Flag)",
    botanicalName: "Acorus calamus",
    primarySystem: "Ayurveda",
    image: "/plants/vacha.jpeg",
    summary:
      "A marsh rhizome (Vacha) classically used to support speech, memory, and clarity of mind, and to clear the chest.",
    uses: ["Speech & memory", "Nervine", "Respiratory support"],
    ailments: ["Brain fog", "Cough", "Anxiety"],
    habitatStates: ["Himachal Pradesh", "Jammu & Kashmir", "Manipur", "Nagaland"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Purified rhizome powder",
        description:
          "Vacha is a potent Medhya herb for speech and intellect, balancing Vata-Kapha; it is used purified in small doses.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Vasambu paste",
        description:
          "Traditionally given to support speech and digestion, often as a purified paste in small quantities.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Potent — use only purified, in small doses; avoid high doses and during pregnancy.",
    citations: ["CCRAS", "Siddha Pharmacopoeia"],
    heroMetric: "Herb of speech",
  },
  {
    id: "24",
    slug: "patha",
    commonName: "Patha",
    botanicalName: "Cissampelos pareira",
    primarySystem: "Ayurveda",
    image: "/plants/patha.jpeg",
    summary:
      "A slender climbing herb (Patha) valued for calming the gut, settling fevers, and supporting women's health.",
    uses: ["Digestion", "Fever relief", "Women's health"],
    ailments: ["Diarrhoea", "Fever", "Indigestion"],
    habitatStates: ["West Bengal", "Assam", "Kerala", "Tamil Nadu"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Root decoction",
        description:
          "Patha is used in Grahani (gut) and Jwara (fever) formulations, balancing Kapha-Pitta and toning the digestive tract.",
        confidenceLabel: "Common",
      },
      {
        name: "Siddha",
        preparation: "Ponmusutai root",
        description:
          "Used for loose motions, fevers, and as a supportive herb in women's health formulations.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Use under guidance, especially during pregnancy.",
    citations: ["CCRAS", "Siddha Central Research"],
    heroMetric: "Gut-calming climber",
  },
  {
    id: "25",
    slug: "vidanga",
    commonName: "Vidanga",
    botanicalName: "Embelia ribes",
    primarySystem: "Ayurveda",
    image: "/plants/vidanga.jpeg",
    summary:
      "Small peppery berries (Vidanga) that are Ayurveda's classic Krimighna — used to expel intestinal worms and support clean digestion.",
    uses: ["Deworming", "Digestion", "Detox"],
    ailments: ["Intestinal worms", "Indigestion", "Skin irritation"],
    habitatStates: ["Karnataka", "Kerala", "Maharashtra", "Tamil Nadu"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Dried fruit powder",
        description:
          "Vidanga is the foremost Krimighna (anthelmintic) dravya, clearing intestinal worms and Ama while kindling digestion.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Vaividangam powder",
        description:
          "Used to expel worms and support digestive and skin health in classical formulations.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Use under guidance; avoid high doses during pregnancy.",
    citations: ["CCRAS", "Siddha Pharmacopoeia"],
    heroMetric: "Classic dewormer",
  },
  {
    id: "26",
    slug: "shatavari",
    commonName: "Shatavari",
    botanicalName: "Asparagus racemosus",
    primarySystem: "Ayurveda",
    image: "/plants/shatavari.jpeg",
    summary:
      "A climbing wild asparagus (Shatavari) revered as the foremost women's rejuvenative — cooling, nourishing, and supportive of hormonal balance and lactation.",
    uses: ["Women's health", "Rejuvenation", "Lactation support"],
    ailments: ["Fatigue", "Hormonal imbalance", "Acidity"],
    habitatStates: ["Madhya Pradesh", "Maharashtra", "Karnataka", "Uttarakhand"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Root powder or medicated ghee",
        description:
          "Shatavari is a Pitta-pacifying Rasayana for women, used to support reproductive health, lactation, and to soothe hyperacidity.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Thanneervittan kizhangu tonic",
        description:
          "Used as a cooling, strengthening tonic supporting stamina, fluids, and women's wellbeing.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Generally safe; those with oestrogen-sensitive conditions should seek guidance.",
    citations: ["CCRAS", "AYUSH Research Portal"],
    heroMetric: "Women's rejuvenative",
  },
  {
    id: "27",
    slug: "haritaki",
    commonName: "Haritaki",
    botanicalName: "Terminalia chebula",
    primarySystem: "Ayurveda",
    image: "/plants/haritaki.jpeg",
    summary:
      "The 'king of medicines' (Haritaki) — a small myrobalan fruit that gently cleanses the gut, regulates bowels, and rejuvenates all three doshas.",
    uses: ["Digestion", "Gentle detox", "Rejuvenation"],
    ailments: ["Constipation", "Indigestion", "Bloating"],
    habitatStates: ["Madhya Pradesh", "Maharashtra", "West Bengal", "Tamil Nadu"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Fruit powder or part of Triphala",
        description:
          "Haritaki is one of the three fruits in Triphala, prized as a Rasayana that regulates digestion and gently clears the bowels.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Halela infusion",
        description:
          "Used as a digestive and cleansing agent to tone the gut and support elimination.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Avoid during pregnancy, dehydration, or severe weakness without guidance.",
    citations: ["CCRAS", "National Formulary of Unani Medicine"],
    heroMetric: "King of medicines",
  },
  {
    id: "28",
    slug: "bibhitaki",
    commonName: "Bibhitaki",
    botanicalName: "Terminalia bellirica",
    primarySystem: "Ayurveda",
    image: "/plants/bibhitaki.jpeg",
    summary:
      "The third fruit of Triphala (Bibhitaki), valued for clearing Kapha from the chest, supporting the lungs, voice, and healthy digestion.",
    uses: ["Respiratory support", "Digestion", "Detox"],
    ailments: ["Cough", "Cold", "Indigestion"],
    habitatStates: ["Madhya Pradesh", "Chhattisgarh", "Maharashtra", "Odisha"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Fruit powder or part of Triphala",
        description:
          "Bibhitaki (Vibhitaka) balances Kapha, clears the respiratory passages, and forms a third of the classic Triphala blend.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Balela decoction",
        description:
          "Used to relieve cough, support the throat, and aid digestion in cold-damp conditions.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Use in moderation; seek guidance during pregnancy.",
    citations: ["CCRAS", "National Medicinal Plants Board"],
    heroMetric: "Triphala's lung fruit",
  },
  {
    id: "29",
    slug: "gokshura",
    commonName: "Gokshura",
    botanicalName: "Tribulus terrestris",
    primarySystem: "Ayurveda",
    image: "/plants/gokshura.jpeg",
    summary:
      "A creeping spiny fruit (Gokshura) that is Ayurveda's classic diuretic and urinary tonic, also used to build strength and vitality.",
    uses: ["Urinary health", "Vitality", "Kidney support"],
    ailments: ["Urinary discomfort", "Kidney stones", "Weakness"],
    habitatStates: ["Rajasthan", "Gujarat", "Madhya Pradesh", "Maharashtra"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Fruit powder or decoction",
        description:
          "Gokshura is a soothing diuretic (Mutrala) used to ease urinary flow, support the kidneys, and as a strengthening Rasayana.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Khar-e-Khasak infusion",
        description:
          "Used to promote urine flow, flush the urinary tract, and support vigour.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Use cautiously with diuretic medication or in pregnancy.",
    citations: ["CCRAS", "AYUSH Research Portal"],
    heroMetric: "Urinary tonic",
  },
  {
    id: "30",
    slug: "punarnava",
    commonName: "Punarnava",
    botanicalName: "Boerhavia diffusa",
    primarySystem: "Ayurveda",
    image: "/plants/punarnava.jpeg",
    summary:
      "A spreading monsoon herb whose name means 'renewer' (Punarnava) — the classic Ayurvedic remedy for water retention, swelling, and kidney and liver support.",
    uses: ["Anti-swelling", "Kidney support", "Liver support"],
    ailments: ["Water retention", "Swelling", "Fatigue"],
    habitatStates: ["Uttar Pradesh", "Bihar", "Maharashtra", "West Bengal"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Whole plant decoction",
        description:
          "Punarnava is the foremost anti-oedema (Shothahara) herb, used as a diuretic to reduce swelling and support kidney and liver function.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Mukkirattai preparations",
        description:
          "Used to relieve fluid retention and support renal and hepatic health in classical formulations.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Use cautiously with diuretics; seek guidance in kidney disease or pregnancy.",
    citations: ["CCRAS", "Siddha Pharmacopoeia"],
    heroMetric: "The renewer",
  },
  {
    id: "31",
    slug: "mulethi",
    commonName: "Mulethi (Licorice)",
    botanicalName: "Glycyrrhiza glabra",
    primarySystem: "Ayurveda",
    image: "/plants/mulethi.jpeg",
    summary:
      "Sweet licorice root (Yashtimadhu) soothing to the throat and stomach — a classic remedy for sore throats, cough, and acidity.",
    uses: ["Throat soothing", "Respiratory support", "Digestion"],
    ailments: ["Sore throat", "Cough", "Acidity"],
    habitatStates: ["Jammu & Kashmir", "Punjab", "Himachal Pradesh"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Root powder or decoction",
        description:
          "Yashtimadhu is a sweet, cooling demulcent that soothes the throat and stomach lining, calms cough, and eases hyperacidity.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Asl-us-Soos infusion",
        description:
          "Used as a soothing expectorant for the chest and throat and to comfort the digestive tract.",
        confidenceLabel: "Foundational",
      },
    ],
    safetyNote: "Long-term or high doses may raise blood pressure; avoid in hypertension without guidance.",
    citations: ["CCRAS", "National Formulary of Unani Medicine"],
    heroMetric: "Throat-soothing root",
  },
  {
    id: "32",
    slug: "kalmegh",
    commonName: "Kalmegh",
    botanicalName: "Andrographis paniculata",
    primarySystem: "Ayurveda",
    image: "/plants/kalmegh.jpeg",
    summary:
      "Intensely bitter 'king of bitters' (Kalmegh) — a monsoon herb turned to for fevers, immunity, and liver protection.",
    uses: ["Immunity", "Fever recovery", "Liver support"],
    ailments: ["Fever", "Low immunity", "Liver strain"],
    habitatStates: ["West Bengal", "Assam", "Madhya Pradesh", "Tamil Nadu"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Whole plant juice or powder",
        description:
          "Kalmegh (Bhunimba) is a bitter febrifuge and hepatoprotective herb used to clear fevers, support immunity, and protect the liver.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Nilavembu decoction",
        description:
          "A key ingredient of the famed Nilavembu Kudineer, used for fevers and seasonal infections.",
        confidenceLabel: "Foundational",
      },
    ],
    safetyNote: "Very bitter; avoid during pregnancy and use cautiously with immune-modulating drugs.",
    citations: ["CCRAS", "Siddha Central Research"],
    heroMetric: "King of bitters",
  },
  {
    id: "33",
    slug: "manjistha",
    commonName: "Manjistha",
    botanicalName: "Rubia cordifolia",
    primarySystem: "Ayurveda",
    image: "/plants/manjistha.jpeg",
    summary:
      "A red-rooted climber (Manjistha) that is Ayurveda's premier blood purifier — used for clear skin, lymph flow, and healthy complexion.",
    uses: ["Blood purification", "Skin health", "Lymph support"],
    ailments: ["Skin irritation", "Acne", "Inflammation"],
    habitatStates: ["Himachal Pradesh", "Uttarakhand", "Karnataka", "Kerala"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Root powder or decoction",
        description:
          "Manjistha is the foremost Raktashodhaka (blood purifier), used to cool the blood, clear the skin, and support lymphatic flow.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Manjitti preparations",
        description:
          "Used to purify the blood and treat skin complaints and inflammatory conditions.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "May give urine a reddish tint; use under guidance during pregnancy.",
    citations: ["CCRAS", "Siddha Pharmacopoeia"],
    heroMetric: "Blood purifier",
  },
  {
    id: "34",
    slug: "gudmar",
    commonName: "Gudmar",
    botanicalName: "Gymnema sylvestre",
    primarySystem: "Ayurveda",
    image: "/plants/gudmar.jpeg",
    summary:
      "The 'sugar destroyer' (Gudmar / Meshashringi) — a woody climber whose leaves blunt the taste of sweetness and are used to support healthy blood sugar.",
    uses: ["Blood sugar support", "Metabolism", "Sugar craving control"],
    ailments: ["Diabetes", "Sugar cravings", "Obesity"],
    habitatStates: ["Madhya Pradesh", "Maharashtra", "Tamil Nadu", "Andhra Pradesh"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Leaf powder or decoction",
        description:
          "Meshashringi is the classic anti-diabetic (Madhumeha) herb, used to reduce sugar cravings and support healthy glucose metabolism.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Sirukurinjan leaf",
        description:
          "Chewed or brewed to temporarily suppress sweet taste and support metabolic balance.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "May lower blood sugar; monitor closely with diabetes medication.",
    citations: ["CCRAS", "AYUSH Research Portal"],
    heroMetric: "Sugar destroyer",
  },
  {
    id: "35",
    slug: "jatamansi",
    commonName: "Jatamansi",
    botanicalName: "Nardostachys jatamansi",
    primarySystem: "Ayurveda",
    image: "/plants/jatamansi.jpeg",
    summary:
      "A Himalayan spikenard (Jatamansi) whose aromatic rhizome is a prized nervine — calming the mind, easing anxiety, and supporting restful sleep.",
    uses: ["Calming", "Sleep support", "Nervine"],
    ailments: ["Anxiety", "Insomnia", "Stress"],
    habitatStates: ["Uttarakhand", "Himachal Pradesh", "Sikkim"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Rhizome powder or medicated oil",
        description:
          "Jatamansi is a Medhya nervine that calms Vata, soothes the mind, and is used for anxiety and disturbed sleep.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Sunbul-ut-Teeb infusion",
        description:
          "Valued as a calming aromatic for the nerves and heart and to support sleep.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Generally gentle; use cautiously with sedatives and in pregnancy.",
    citations: ["CCRAS", "National Formulary of Unani Medicine"],
    heroMetric: "Himalayan calmer",
  },
  {
    id: "36",
    slug: "sarpagandha",
    commonName: "Sarpagandha",
    botanicalName: "Rauvolfia serpentina",
    primarySystem: "Ayurveda",
    image: "/plants/sarpagandha.jpeg",
    summary:
      "A serpent-rooted herb (Sarpagandha) historically used to calm agitation and lower high blood pressure — a potent remedy handled with care.",
    uses: ["Blood pressure support", "Calming", "Sleep support"],
    ailments: ["High blood pressure", "Anxiety", "Insomnia"],
    habitatStates: ["Bihar", "West Bengal", "Assam", "Odisha"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Purified root powder",
        description:
          "Sarpagandha is used in small, purified doses to calm the mind (Unmada) and steady elevated blood pressure.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Asrol preparation",
        description:
          "Used traditionally to lower blood pressure and quieten nervous agitation under supervision.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Potent — only under professional supervision; avoid in depression, pregnancy, and with BP drugs.",
    citations: ["CCRAS", "National Formulary of Unani Medicine"],
    heroMetric: "Blood-pressure herb",
  },
  {
    id: "37",
    slug: "safed-musli",
    commonName: "Safed Musli",
    botanicalName: "Chlorophytum borivilianum",
    primarySystem: "Ayurveda",
    image: "/plants/safed-musli.jpeg",
    summary:
      "White-tubered Safed Musli, a strengthening Rasayana used as a natural tonic for vitality, stamina, and overall rejuvenation.",
    uses: ["Vitality", "Strength", "Rejuvenation"],
    ailments: ["Weakness", "Fatigue", "Low stamina"],
    habitatStates: ["Madhya Pradesh", "Gujarat", "Rajasthan", "Maharashtra"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Dried root powder with milk",
        description:
          "Safed Musli is a Vajikarana and Balya Rasayana used to build strength, stamina, and vitality, typically taken with milk.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Taniravi thang tonic",
        description:
          "Used as a nourishing, strengthening tonic to restore energy and reserves.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Generally safe; those managing blood sugar should use with guidance.",
    citations: ["CCRAS", "National Medicinal Plants Board"],
    heroMetric: "Strength tonic",
  },
  {
    id: "38",
    slug: "kutki",
    commonName: "Kutki",
    botanicalName: "Picrorhiza kurroa",
    primarySystem: "Ayurveda",
    image: "/plants/kutki.jpeg",
    summary:
      "A bitter Himalayan rhizome (Kutki) celebrated as a potent liver protector and gentle bitter tonic for digestion and fevers.",
    uses: ["Liver support", "Digestion", "Fever recovery"],
    ailments: ["Liver strain", "Indigestion", "Fever"],
    habitatStates: ["Himachal Pradesh", "Uttarakhand", "Jammu & Kashmir", "Sikkim"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Rhizome powder or decoction",
        description:
          "Kutki (Katuki) is a foremost hepatoprotective bitter, used to support the liver, kindle digestion, and clear Pitta fevers.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Kutki decoction",
        description:
          "Used as a bitter tonic to support the liver and relieve sluggish digestion.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Very bitter and potent; avoid high doses and use cautiously in pregnancy.",
    citations: ["CCRAS", "AYUSH Research Portal"],
    heroMetric: "Liver protector",
  },
  {
    id: "39",
    slug: "nagarmotha",
    commonName: "Nagarmotha",
    botanicalName: "Cyperus rotundus",
    primarySystem: "Ayurveda",
    image: "/plants/nagarmotha.jpeg",
    summary:
      "An aromatic sedge tuber (Nagarmotha / Musta) that is a classic digestive and fever herb — used to settle the gut, curb diarrhoea, and cool the body.",
    uses: ["Digestion", "Fever relief", "Anti-diarrhoeal"],
    ailments: ["Diarrhoea", "Indigestion", "Fever"],
    habitatStates: ["Uttar Pradesh", "Madhya Pradesh", "Maharashtra", "Tamil Nadu"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Rhizome powder or decoction",
        description:
          "Musta is a classic digestive and Grahi (absorbent) herb used to curb diarrhoea, kindle digestion, and cool Pitta fevers.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Siddha",
        preparation: "Korai kizhangu decoction",
        description:
          "Used as a cooling digestive to control loose motions and support fever recovery.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Generally safe in moderate amounts; seek guidance in pregnancy.",
    citations: ["CCRAS", "Siddha Pharmacopoeia"],
    heroMetric: "Aromatic digestive sedge",
  },
  {
    id: "40",
    slug: "atis",
    commonName: "Atis",
    botanicalName: "Aconitum heterophyllum",
    primarySystem: "Ayurveda",
    image: "/plants/atis.jpeg",
    summary:
      "A rare Himalayan root (Ativisha) — unusually a non-toxic aconite — used as a bitter tonic for fevers, digestion, and children's ailments.",
    uses: ["Fever recovery", "Digestion", "Immunity"],
    ailments: ["Fever", "Indigestion", "Diarrhoea"],
    habitatStates: ["Himachal Pradesh", "Uttarakhand", "Jammu & Kashmir"],
    systems: [
      {
        name: "Ayurveda",
        preparation: "Root powder or decoction",
        description:
          "Ativisha is a safe bitter (Deepana-Pachana) used for fevers, weak digestion, and diarrhoea, and is gentle enough for children.",
        confidenceLabel: "Foundational",
      },
      {
        name: "Unani",
        preparation: "Atees infusion",
        description:
          "Used as a digestive and febrifuge tonic, valued for being non-toxic among aconites.",
        confidenceLabel: "Common",
      },
    ],
    safetyNote: "Ensure correct species (A. heterophyllum); other aconites are toxic. Use under guidance.",
    citations: ["CCRAS", "National Formulary of Unani Medicine"],
    heroMetric: "Safe bitter tonic",
  },
];

export function getPlants(): Plant[] {
  return mockPlants;
}

export function getPlantBySlug(slug: string): Plant | undefined {
  return mockPlants.find((plant) => plant.slug === slug);
}

export function searchPlants(query: string, system?: string, ailment?: string) {
  const normalized = query.trim().toLowerCase();

  return mockPlants.filter((plant) => {
    const queryMatch =
      normalized.length === 0 ||
      [plant.commonName, plant.botanicalName, plant.summary, ...plant.uses].some(
        (value) => value.toLowerCase().includes(normalized),
      );
    const systemMatch = !system || plant.systems.some((item) => item.name === system);
    const ailmentMatch = !ailment || plant.ailments.includes(ailment);

    return queryMatch && systemMatch && ailmentMatch;
  });
}

export function getAllSystems() {
  return ["Ayurveda", "Yoga", "Unani", "Siddha", "Homeopathy"];
}

export function getAllAilments() {
  return Array.from(new Set(mockPlants.flatMap((plant) => plant.ailments))).sort();
}

export function getRelatedPlants(slug: string) {
  const plant = getPlantBySlug(slug);

  if (!plant) {
    return [];
  }

  return mockPlants
    .filter((candidate) => candidate.slug !== slug)
    .filter((candidate) =>
      candidate.ailments.some((ailment) => plant.ailments.includes(ailment)),
    )
    .slice(0, 2);
}
