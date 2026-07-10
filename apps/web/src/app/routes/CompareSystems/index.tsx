import type React from "react";
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPlants } from "@/features/plants/api";
import { ailmentComparisons } from "@/features/compareSystems/data";
import type { Plant, SystemName } from "@/features/plants/types";
import { ArrowRightIcon } from "@/components/ui/Icon";
import { useReveal } from "@/lib/useReveal";

/* Documentation depth: how firmly a tradition records the plant. */
const CONFIDENCE_WEIGHT = { Foundational: 3, Common: 2, Emerging: 1 } as const;

const SYSTEM_COLOR: Record<SystemName, string> = {
  Ayurveda: "#d8a13a",
  Yoga: "#d0895a",
  Unani: "#5aa0c0",
  Siddha: "#74c063",
  Homeopathy: "#b48ac9",
};

const SYSTEM_ORDER: SystemName[] = ["Ayurveda", "Yoga", "Unani", "Siddha", "Homeopathy"];

/* Symptoms that also have a curated five-system reading. */
const CURATED_KEYWORDS: Record<string, string[]> = {
  "joint-pain": ["Joint pain", "Stiffness", "Swelling", "Muscle ache"],
  respiratory: ["Cough", "Cold"],
  "stress-fatigue": ["Stress", "Insomnia", "Fatigue", "Anxiety", "Brain fog", "Weakness"],
  "skin-purification": ["Skin irritation", "Burns", "Wounds"],
};

type Scored = {
  plant: Plant;
  score: number;
  segments: { system: SystemName; weight: number; preparation: string }[];
};

function scorePlant(plant: Plant): Scored {
  const segments = [...plant.systems]
    .sort((a, b) => SYSTEM_ORDER.indexOf(a.name) - SYSTEM_ORDER.indexOf(b.name))
    .map((s) => ({
      system: s.name,
      weight: CONFIDENCE_WEIGHT[s.confidenceLabel],
      preparation: s.preparation,
    }));
  return { plant, score: segments.reduce((sum, s) => sum + s.weight, 0), segments };
}

export function CompareSystemsPage() {
  useReveal();
  const plants = getPlants();
  const [params, setParams] = useSearchParams();

  const symptoms = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of plants) for (const a of p.ailments) counts.set(a, (counts.get(a) ?? 0) + 1);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));
  }, [plants]);

  const paramSymptom = params.get("symptom");
  const symptom =
    paramSymptom && symptoms.some((s) => s.name === paramSymptom)
      ? paramSymptom
      : symptoms[0].name;

  const scored = useMemo(
    () =>
      plants
        .filter((p) => p.ailments.includes(symptom))
        .map(scorePlant)
        .sort((a, b) => b.score - a.score),
    [plants, symptom],
  );

  const [inspectedSlug, setInspectedSlug] = useState<string | null>(null);
  const inspected =
    scored.find((s) => s.plant.slug === inspectedSlug) ?? scored[0];

  const maxScore = Math.max(...scored.map((s) => s.score), 1);

  const curated = ailmentComparisons.find((c) =>
    (CURATED_KEYWORDS[c.id] ?? []).includes(symptom),
  );

  const selectSymptom = (name: string) => {
    setParams({ symptom: name }, { replace: true });
    setInspectedSlug(null);
  };

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="The comparison ledger"
        title="One symptom, many remedies"
        description="Pick a symptom from the ledger. The bars show every plant the traditions record for it — and how deeply each of the five systems documents that plant."
      />

      <div className="cmp-layout">
        {/* ---------- symptom ledger ---------- */}
        <aside className="cmp-rail">
          <div className="cmp-rail-head">
            <p className="mono-label">Symptoms · {symptoms.length}</p>
          </div>
          <div className="cmp-rail-list" role="group" aria-label="Choose a symptom">
            {symptoms.map((s) => (
              <button
                key={s.name}
                className={s.name === symptom ? "cmp-symptom active" : "cmp-symptom"}
                aria-pressed={s.name === symptom}
                onClick={() => selectSymptom(s.name)}
              >
                {s.name}
                <span className="n">{String(s.count).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* ---------- evidence chart ---------- */}
        <section className="cmp-panel io-reveal">
          <div className="cmp-panel-head">
            <div>
              <p className="mono-label">
                {scored.length} {scored.length === 1 ? "plant" : "plants"} recorded
              </p>
              <h2>{symptom}</h2>
            </div>
            <p className="cmp-metric-note">
              Bar height = documentation depth: each tradition adds ×3 if
              foundational, ×2 if common, ×1 if emerging.
            </p>
          </div>

          <div className="cmp-chart" key={symptom} role="img" aria-label={
            `Documentation depth for ${symptom}: ` +
            scored.map((s) => `${s.plant.commonName} ${s.score}`).join(", ")
          }>
            {scored.map((s, i) => (
              <button
                key={s.plant.slug}
                className={
                  s.plant.slug === inspected?.plant.slug ? "cmp-col active" : "cmp-col"
                }
                onClick={() => setInspectedSlug(s.plant.slug)}
                aria-pressed={s.plant.slug === inspected?.plant.slug}
                aria-label={`${s.plant.commonName}, depth ${s.score} of ${maxScore}. Inspect details.`}
              >
                <span className="score">{s.score}</span>
                <div
                  className="cmp-bar"
                  style={
                    {
                      height: `${(s.score / maxScore) * 88}%`,
                      "--bar-delay": `${i * 50}ms`,
                    } as React.CSSProperties
                  }
                >
                  {s.segments.map((seg) => (
                    <div
                      key={seg.system}
                      className="cmp-seg"
                      style={{
                        flexGrow: seg.weight,
                        background: SYSTEM_COLOR[seg.system],
                      }}
                      title={`${seg.system} — ${seg.preparation}`}
                    />
                  ))}
                </div>
              </button>
            ))}
          </div>
          <div className="cmp-labels" aria-hidden="true">
            {scored.map((s) => (
              <span
                key={s.plant.slug}
                className={s.plant.slug === inspected?.plant.slug ? "active" : undefined}
              >
                {s.plant.commonName}
              </span>
            ))}
          </div>

          <div className="cmp-legend" aria-hidden="true">
            {SYSTEM_ORDER.map((sys) => (
              <span key={sys}>
                <i className="cmp-dot" style={{ background: SYSTEM_COLOR[sys] }} />
                {sys}
              </span>
            ))}
          </div>

          {/* ---------- inspected plant ---------- */}
          {inspected && (
            <div className="cmp-detail" aria-live="polite">
              <div className="cmp-detail-head">
                <h3>{inspected.plant.commonName}</h3>
                <p className="latin-name">{inspected.plant.botanicalName}</p>
              </div>
              {inspected.segments.map((seg) => {
                const usage = inspected.plant.systems.find((s) => s.name === seg.system);
                return (
                  <div key={seg.system} className="cmp-sys-row">
                    <span className="sysname">
                      <i className="cmp-dot" style={{ background: SYSTEM_COLOR[seg.system] }} />
                      {seg.system}
                    </span>
                    <span className="prep">
                      <em>{usage?.preparation}</em> — {usage?.description}
                    </span>
                    <span className="compare-conf" data-c={usage?.confidenceLabel}>
                      {usage?.confidenceLabel}
                    </span>
                  </div>
                );
              })}
              <p className="cmp-safety">{inspected.plant.safetyNote}</p>
              <Link className="text-link" to={`/plants/${inspected.plant.slug}`}>
                Open specimen <ArrowRightIcon width={15} height={15} />
              </Link>
            </div>
          )}
        </section>
      </div>

      {/* ---------- curated five-system reading ---------- */}
      {curated && (
        <section className="compare-band io-reveal">
          <div className="compare-head">
            <div>
              <p className="mono-label">Five readings of this concern</p>
              <h2>{curated.name}</h2>
            </div>
          </div>
          <p className="section-lead" style={{ maxWidth: "62ch" }}>
            {curated.description}
          </p>
          <div className="compare-rows" style={{ marginTop: "18px" }}>
            {SYSTEM_ORDER.map((system, i) => {
              const detail = curated.systems[system];
              const row = (
                <>
                  <div className="compare-sys">
                    <span className="n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="name">{system}</span>
                  </div>
                  <div className="compare-remedy">
                    <em>{detail.remedy}</em> — {detail.philosophy}{" "}
                    <span style={{ color: "var(--sage-dim)" }}>({detail.preparation})</span>
                  </div>
                  <span className="compare-conf" data-c={detail.confidence}>
                    {detail.confidence}
                  </span>
                </>
              );
              return detail.linkedPlantSlug ? (
                <Link
                  key={system}
                  className="compare-row"
                  to={`/plants/${detail.linkedPlantSlug}`}
                >
                  {row}
                </Link>
              ) : (
                <div key={system} className="compare-row">
                  {row}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
