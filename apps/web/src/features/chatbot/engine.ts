// The Vaidya's knowledge engine — deterministic retrieval over the live plant
// dataset. No canned per-plant strings: every answer is composed from the same
// records that power Search, Compare, and the specimen pages.
import { getPlants } from "@/features/plants/api";
import type { Plant, SystemName } from "@/features/plants/types";

const WEIGHT = { Foundational: 3, Common: 2, Emerging: 1 } as const;

const SYSTEM_LORE: Record<SystemName, string> = {
  Ayurveda:
    "Ayurveda works by balancing the three doshas — Vata, Pitta, and Kapha — through herbs, diet, and daily routine.",
  Yoga: "Yoga approaches health through breath, movement, and stillness — clearing pranic pathways rather than prescribing substances.",
  Unani:
    "Unani balances the four humors (blood, phlegm, yellow bile, black bile), often through syrups, conserves, and warming preparations.",
  Siddha:
    "Siddha, the Tamil tradition, regulates the three vital forces — Vali, Azhal, and Kabham — with herbs, minerals, and external therapies.",
  Homeopathy:
    "Homeopathy follows 'like cures like' — highly diluted preparations matched to the person's precise symptom picture.",
};

const SYSTEM_NAMES: SystemName[] = ["Ayurveda", "Yoga", "Unani", "Siddha", "Homeopathy"];

/* Everyday phrasing → the canonical ailment terms used in the dataset. */
const SYMPTOM_SYNONYMS: Array<[RegExp, string]> = [
  [/\b(insomnia|sleepless|can'?t sleep|sleep)\b/, "Insomnia"],
  [/\b(anxious|anxiety|panic)\b/, "Anxiety"],
  [/\b(stress|tension|overwhelm)/, "Stress"],
  [/\b(acne|pimples?|rash|eczema|itch\w*)\b/, "Skin irritation"],
  [/\b(tired|exhaust\w*|low energy|weakness)\b/, "Fatigue"],
  [/\b(memory|focus|concentrat\w*|brain fog)\b/, "Brain fog"],
  [/\b(immunity|immune)\b/, "Low immunity"],
  [/\b(sugar|diabet\w*)\b/, "Diabetes"],
  [/\b(hair fall|hair loss|balding|hair)\b/, "Hair fall"],
  [/\bworms?\b/, "Intestinal worms"],
  [/\b(blood pressure|hypertension|bp)\b/, "High blood pressure"],
  [/\b(bloat\w*|flatulence|gassy|gas)\b/, "Bloating"],
  [/\b(indigestion|digestion|digestive|stomach)\b/, "Indigestion"],
  [/\b(toothache|tooth|dental|gums?)\b/, "Toothache"],
  [/\bburns?\b/, "Burns"],
  [/\b(diarrh\w*|loose motions?)\b/, "Diarrhoea"],
  [/\b(joints?|arthritis|knees?)\b/, "Joint pain"],
  [/\bstiff\w*\b/, "Stiffness"],
  [/\bcough\w*\b/, "Cough"],
  [/\b(cold|congestion|blocked nose)\b/, "Cold"],
  [/\bfevers?\b/, "Fever"],
  [/\b(nausea|vomit\w*|queasy)\b/, "Nausea"],
  [/\b(wounds?|cuts?)\b/, "Wounds"],
  [/\binflammat\w*\b/, "Inflammation"],
  [/\b(heart|palpitat\w*|cardiac)\b/, "Palpitations"],
  [/\bliver\b/, "Liver strain"],
  [/\bconstipat\w*\b/, "Constipation"],
  [/\bcolic\b/, "Colic"],
  [/\b(acidity|acid reflux|heartburn)\b/, "Acidity"],
];

const link = (p: Plant) => `[${p.commonName}](/plants/${p.slug})`;
const depth = (p: Plant) => p.systems.reduce((s, x) => s + WEIGHT[x.confidenceLabel], 0);

function findPlants(q: string): Plant[] {
  const hits: Plant[] = [];
  for (const p of getPlants()) {
    const aliases = new Set<string>([
      p.commonName.toLowerCase(),
      p.botanicalName.toLowerCase(),
      p.slug.replace(/-/g, " "),
      ...p.commonName.toLowerCase().split(/[\s()]+/),
    ]);
    for (const alias of aliases) {
      if (alias.length > 3 && q.includes(alias)) {
        hits.push(p);
        break;
      }
    }
  }
  return hits;
}

function findAilments(q: string): string[] {
  const all = new Set(getPlants().flatMap((p) => p.ailments));
  const found: string[] = [];
  // exact dataset terms first
  for (const a of all) {
    if (q.includes(a.toLowerCase()) && !found.includes(a)) found.push(a);
  }
  // everyday phrasing
  for (const [re, canonical] of SYMPTOM_SYNONYMS) {
    if (re.test(q) && all.has(canonical) && !found.includes(canonical)) found.push(canonical);
  }
  return found;
}

function plantAnswer(p: Plant): string {
  const preparations = p.systems
    .map((s) => `· ${s.name} — ${s.preparation}: ${s.description}`)
    .join("\n");
  return (
    `${link(p)} · ${p.botanicalName} — primary tradition: ${p.primarySystem}.\n\n` +
    `${p.summary}\n\n` +
    `How the traditions prepare it:\n${preparations}\n\n` +
    `Recorded for: ${p.ailments.join(", ")}.\n\n` +
    `Take care: ${p.safetyNote}`
  );
}

function preparationAnswer(p: Plant): string {
  const preparations = p.systems
    .map((s) => `· ${s.name} (${s.confidenceLabel.toLowerCase()}) — ${s.preparation}: ${s.description}`)
    .join("\n");
  return (
    `Here is how the traditions take ${link(p)}:\n\n${preparations}\n\n` +
    `Take care: ${p.safetyNote}`
  );
}

function safetyAnswer(p: Plant): string {
  return (
    `On the safety of ${link(p)}: ${p.safetyNote}\n\n` +
    `The herbarium records it for ${p.ailments.join(", ").toLowerCase()} — but for dosing, interactions, pregnancy, or ongoing conditions, please speak with a qualified practitioner.`
  );
}

function symptomAnswer(ailment: string): string {
  const matches = getPlants()
    .filter((p) => p.ailments.includes(ailment))
    .sort((a, b) => depth(b) - depth(a));
  if (matches.length === 0) {
    return `The ledger has no plant recorded for "${ailment}" yet. Try another symptom, or browse the [collection](/search).`;
  }
  const rows = matches
    .slice(0, 6)
    .map((p) => `· ${link(p)} (${p.botanicalName}) — ${p.systems[0].name}: ${p.systems[0].preparation}`)
    .join("\n");
  const more = matches.length > 6 ? `\n…and ${matches.length - 6} more.` : "";
  return (
    `For ${ailment.toLowerCase()}, the herbarium records ${matches.length} ${matches.length === 1 ? "plant" : "plants"} — deepest documentation first:\n\n${rows}${more}\n\n` +
    `See how the five systems each read this concern on the [comparison ledger](/compare?symptom=${encodeURIComponent(ailment)}).`
  );
}

function compareTwoAnswer(a: Plant, b: Plant): string {
  const shared = a.ailments.filter((x) => b.ailments.includes(x));
  const line = (p: Plant) =>
    `${link(p)} (${p.botanicalName}) — ${p.summary} Its home tradition is ${p.primarySystem}.`;
  const sharedLine =
    shared.length > 0
      ? `\n\nBoth are recorded for: ${shared.join(", ").toLowerCase()}.`
      : `\n\nTheir recorded uses barely overlap — they serve different corners of the materia medica.`;
  return `Side by side:\n\n${line(a)}\n\n${line(b)}${sharedLine}`;
}

function systemAnswer(sys: SystemName): string {
  const primaries = getPlants().filter((p) => p.primarySystem === sys);
  const list = primaries.slice(0, 8).map(link).join(", ");
  const more =
    primaries.length > 8
      ? `, and ${primaries.length - 8} more in the [collection](/search?system=${sys})`
      : "";
  const roster =
    primaries.length > 0
      ? `\n\nSpecimens whose primary tradition is ${sys}: ${list}${more}.`
      : `\n\nNo specimen in the ledger claims ${sys} as its primary tradition, though several are prepared its way — see the [comparison ledger](/compare).`;
  return SYSTEM_LORE[sys] + roster;
}

function allSystemsAnswer(): string {
  const lore = SYSTEM_NAMES.map((s) => `· ${s} — ${SYSTEM_LORE[s]}`).join("\n");
  return (
    `The five AYUSH traditions read the same plants through different lenses:\n\n${lore}\n\n` +
    `Pick any symptom on the [comparison ledger](/compare) to watch all five work on one problem.`
  );
}

function defaultAnswer(): string {
  const plants = getPlants();
  const names = plants.slice(0, 3).map((p) => p.commonName).join(", ");
  return (
    `I read from the herbarium's ${plants.length} specimens — nothing more, nothing less. Ask me things like:\n\n` +
    `· A plant — "Tell me about ${names.split(", ")[0]}"\n` +
    `· A symptom — "What helps with indigestion?"\n` +
    `· A preparation — "How do I take Ashwagandha?"\n` +
    `· Safety — "Is Neem safe?"\n` +
    `· The traditions — "How does Unani differ from Ayurveda?"`
  );
}

export function askVaidya(query: string): string {
  const q = query.trim().toLowerCase();

  if (/^(hi|hello|hey|namaste|hola|yo)\b/.test(q) && q.length < 24) {
    return `Namaste. I keep this herbarium's ledger — ${getPlants().length} specimens across the five AYUSH traditions. Ask about a plant, a symptom, or how a tradition prepares its remedies.`;
  }
  if (/thank/.test(q)) {
    return "It is my pleasure. The garden is always open — come back with any leaf on your mind.";
  }

  const plants = findPlants(q);
  const ailments = findAilments(q);
  const wantsCompare = /\b(vs|versus|compare|difference|differ|better)\b/.test(q);
  const wantsSafety = /\b(safe|safety|pregnan\w*|side effects?|caution|risk|interact\w*)\b/.test(q);
  const wantsPreparation = /\b(prepare|preparation|dosage|dose|recipe|consume|drink|apply|how (do|to|should|can) .*(take|use|make|eat))\b/.test(q);
  const mentionedSystems = SYSTEM_NAMES.filter((s) => q.includes(s.toLowerCase()));

  if (plants.length >= 2 && wantsCompare) return compareTwoAnswer(plants[0], plants[1]);
  if (plants.length >= 1) {
    if (wantsSafety) return safetyAnswer(plants[0]);
    if (wantsPreparation) return preparationAnswer(plants[0]);
    return plantAnswer(plants[0]);
  }
  if (ailments.length >= 1) return symptomAnswer(ailments[0]);
  if (mentionedSystems.length >= 2 || (mentionedSystems.length >= 1 && wantsCompare)) {
    return allSystemsAnswer();
  }
  if (mentionedSystems.length === 1) return systemAnswer(mentionedSystems[0]);
  if (wantsCompare || /\bayush\b|\bsystems?\b|traditions?\b/.test(q)) return allSystemsAnswer();

  return defaultAnswer();
}
