import type { SystemUsage } from "@/features/plants/types";

type SystemUsageTabsProps = {
  systems: SystemUsage[];
};

export function SystemUsageTabs({ systems }: SystemUsageTabsProps) {
  return (
    <section className="card">
      <div className="card-header">
        <p className="eyebrow">AYUSH systems</p>
        <h3>How different traditions describe this plant</h3>
      </div>
      <div className="stack">
        {systems.map((system) => (
            <div key={system.name} className="system-panel">
              <div className="system-panel-head">
                <h4>{system.name}</h4>
                <span className="pill">{system.preparation}</span>
              </div>
              <p>{system.description}</p>
              <small className="supporting-copy">
                Confidence: {system.confidenceLabel}
              </small>
            </div>
          ))}
      </div>
    </section>
  );
}
