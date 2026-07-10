import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPlants } from "@/features/plants/api";
import { PlantCard } from "@/components/plant/PlantCard";

const zones = [
  {
    name: "Respiratory Grove",
    description: "Plants traditionally utilized for respiratory pathways, immunity, and breath support.",
    ailmentKey: "Cough", // will match plants with "Cough" or "Cold"
    alternateAilment: "Cold",
  },
  {
    name: "Mind and Memory Court",
    description: "Herbs and practices associated with mental clarity, memory, and stress adaptation.",
    ailmentKey: "Stress",
    alternateAilment: "Brain fog",
  },
  {
    name: "Skin and Purification Terrace",
    description: "Herbs used to soothe dermal layers, purify tissues, and cleanse the systems.",
    ailmentKey: "Skin irritation",
    alternateAilment: "Dental care",
  },
  {
    name: "Everyday Immunity Path",
    description: "Daily health support, joint mobility, bone strength, and foundational rejuvenation.",
    ailmentKey: "Fatigue",
    alternateAilment: "Joint pain",
  },
];

export function GardenClassicPage() {
  const [selectedSystem, setSelectedSystem] = useState<string>("All");
  const plants = getPlants();

  const getPlantsForZone = (ailmentKey: string, alternateAilment: string) => {
    return plants.filter((plant) => {
      // System match
      const systemMatch = selectedSystem === "All" || plant.systems.some((s) => s.name === selectedSystem);
      // Zone match based on ailments
      const zoneMatch = plant.ailments.includes(ailmentKey) || plant.ailments.includes(alternateAilment);
      return systemMatch && zoneMatch;
    });
  };

  const systemsList = ["All", "Ayurveda", "Yoga", "Unani", "Siddha", "Homeopathy"];

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Accessible fallback"
        title="Classic Garden Layout"
        description="A traditional, high-accessibility grid representation of the garden, structured by ailment zones and traditional systems."
      />

      {/* System Filters */}
      <section className="card" style={{ padding: "14px 20px" }}>
        <p className="eyebrow" style={{ margin: "0 0 8px 0" }}>Filter Garden Beds by System</p>
        <div className="tag-row" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {systemsList.map((sys) => (
            <button
              key={sys}
              className={`tag ${selectedSystem === sys ? "nav-link-active" : ""}`}
              onClick={() => setSelectedSystem(sys)}
              style={{
                background: selectedSystem === sys ? "var(--turmeric)" : "rgba(159,179,163,0.08)",
                color: selectedSystem === sys ? "#17130a" : "var(--parchment)",
                border: "1px solid var(--border)",
                padding: "6px 14px",
                borderRadius: "20px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {sys}
            </button>
          ))}
        </div>
      </section>

      {/* Garden Zones */}
      <div className="stack" style={{ gap: "30px" }}>
        {zones.map((zone) => {
          const zonePlants = getPlantsForZone(zone.ailmentKey, zone.alternateAilment);
          
          return (
            <section key={zone.name} className="card" style={{ position: "relative" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", borderBottom: "1px solid var(--border)", paddingBottom: "12px", marginBottom: "20px" }}>
                <div style={{ maxWidth: "580px" }}>
                  <p className="eyebrow">Garden Bed</p>
                  <h2 className="section-title" style={{ margin: "4px 0 0 0" }}>{zone.name}</h2>
                  <p className="supporting-copy" style={{ margin: "6px 0 0 0" }}>{zone.description}</p>
                </div>
                <div style={{ padding: "6px 12px", background: "rgba(47, 93, 70, 0.08)", borderRadius: "8px", border: "1px solid var(--moss)", fontSize: "0.8rem", color: "var(--moss)", fontWeight: "bold" }}>
                  {zonePlants.length} species matching
                </div>
              </div>

              {zonePlants.length > 0 ? (
                <div className="grid-3">
                  {zonePlants.map((plant) => (
                    <PlantCard key={plant.id} plant={plant} />
                  ))}
                </div>
              ) : (
                <div style={{ padding: "40px", textAlign: "center", background: "rgba(0,0,0,0.02)", borderRadius: "12px", border: "1px dashed var(--border)" }}>
                  <p className="supporting-copy" style={{ margin: 0 }}>
                    No plants from the {selectedSystem} system are planted in this bed. Try changing filters.
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
