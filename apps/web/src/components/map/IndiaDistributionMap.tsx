import { useState } from "react";

type IndiaDistributionMapProps = {
  states: string[];
};

type Region = {
  id: string;
  name: string;
  path: string; // SVG path
  center: { x: number; y: number };
  representedStates: string[];
};

export function IndiaDistributionMap({ states }: IndiaDistributionMapProps) {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  // Stylized coordinates for a modern abstract map of India (400x320)
  const regions: Region[] = [
    {
      id: "north",
      name: "Northern Himalayas & Plains",
      path: "M 180 15 L 205 10 L 220 30 L 200 65 L 175 60 L 165 40 Z",
      center: { x: 195, y: 35 },
      representedStates: ["Himachal Pradesh", "Uttarakhand", "Punjab", "Delhi", "Jammu & Kashmir", "Haryana"],
    },
    {
      id: "central",
      name: "Central Highlands",
      path: "M 200 65 L 235 68 L 250 110 L 210 135 L 175 110 L 175 75 Z",
      center: { x: 210, y: 95 },
      representedStates: ["Madhya Pradesh", "Uttar Pradesh", "Chhattisgarh"],
    },
    {
      id: "west",
      name: "Western Deserts & Coast",
      path: "M 175 75 L 175 110 L 140 120 L 105 110 L 95 75 L 130 65 Z",
      center: { x: 135, y: 90 },
      representedStates: ["Gujarat", "Rajasthan", "Maharashtra", "Goa"],
    },
    {
      id: "south",
      name: "Deccan & Southern Peninsula",
      path: "M 210 135 L 235 160 L 210 270 L 190 270 L 155 190 L 170 145 Z",
      center: { x: 190, y: 200 },
      representedStates: ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh", "Telangana"],
    },
    {
      id: "east",
      name: "Eastern Plains & Delta",
      path: "M 235 68 L 285 70 L 290 120 L 260 145 L 245 110 Z",
      center: { x: 265, y: 98 },
      representedStates: ["West Bengal", "Odisha", "Bihar", "Jharkhand"],
    },
    {
      id: "northeast",
      name: "Northeastern Hills",
      path: "M 285 70 L 320 60 L 335 75 L 340 95 L 305 105 L 290 85 Z",
      center: { x: 310, y: 80 },
      representedStates: ["Assam", "Sikkim", "Arunachal Pradesh", "Meghalaya", "Manipur", "Mizoram", "Tripura", "Nagaland"],
    },
  ];

  // Check if a region contains any of the plant's habitat states
  const getRegionStatus = (region: Region) => {
    const isNative = region.representedStates.some((s) => states.includes(s));
    const matchingStates = region.representedStates.filter((s) => states.includes(s));
    return { isNative, matchingStates };
  };

  return (
    <section className="card">
      <div className="card-header">
        <p className="eyebrow">Cultivation mapping</p>
        <h3>Geographic Habitat across India</h3>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px", alignItems: "center", marginTop: "14px" }}>
        
        {/* SVG Map Container */}
        <div style={{ background: "rgba(45, 55, 33, 0.03)", borderRadius: "12px", border: "1px solid var(--border)", display: "flex", justifyContent: "center", alignItems: "center", padding: "10px", position: "relative" }}>
          
          <svg width="100%" height="280" viewBox="80 5 280 270">
            {/* Outline Backdrop of India */}
            <path
              d="M 180 15 L 205 10 L 220 30 L 235 68 L 285 70 L 320 60 L 335 75 L 340 95 L 305 105 L 290 85 L 290 120 L 260 145 L 235 160 L 210 270 L 190 270 L 155 190 L 140 120 L 105 110 L 95 75 L 130 65 Z"
              fill="rgba(40, 56, 40, 0.02)"
              stroke="rgba(40, 56, 40, 0.08)"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Individual Regions */}
            {regions.map((region) => {
              const { isNative, matchingStates } = getRegionStatus(region);
              const isHovered = hoveredRegion === region.id;
              
              // Colors
              let fill = "rgba(255, 252, 245, 0.85)";
              let stroke = "rgba(40, 56, 40, 0.2)";
              
              if (isNative) {
                fill = isHovered ? "rgba(127, 170, 104, 0.6)" : "rgba(127, 170, 104, 0.35)";
                stroke = "var(--moss)";
              } else if (isHovered) {
                fill = "rgba(40, 56, 40, 0.08)";
              }

              return (
                <g
                  key={region.id}
                  onMouseEnter={() => setHoveredRegion(region.id)}
                  onMouseLeave={() => setHoveredRegion(null)}
                  style={{ cursor: "pointer", transition: "all 0.2s" }}
                >
                  <path
                    d={region.path}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isHovered ? 2.5 : 1}
                    style={{ transition: "all 0.2s" }}
                  />

                  {/* Native Indicator (Pulse Point) */}
                  {isNative && (
                    <g>
                      <circle
                        cx={region.center.x}
                        cy={region.center.y}
                        r={isHovered ? 6 : 4}
                        fill="var(--moss)"
                        style={{ transition: "all 0.2s" }}
                      />
                      <circle
                        cx={region.center.x}
                        cy={region.center.y}
                        r={isHovered ? 12 : 8}
                        fill="none"
                        stroke="var(--moss)"
                        strokeWidth="1"
                        opacity="0.6"
                        style={{ transformOrigin: `${region.center.x}px ${region.center.y}px` }}
                        className="pulse-ring"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend & Details */}
        <div className="stack" style={{ gap: "14px" }}>
          <div>
            <span style={{ fontSize: "0.75rem", background: "rgba(127, 170, 104, 0.2)", color: "var(--moss)", padding: "4px 10px", borderRadius: "20px", fontWeight: "bold" }}>
              Habitat Zones
            </span>
            <p style={{ fontSize: "0.95rem", margin: "8px 0 0 0" }}>
              This herb primarily grows in regions highlight in <strong style={{ color: "var(--moss)" }}>green</strong>.
            </p>
          </div>

          <div className="system-panel" style={{ padding: "14px", margin: 0, minHeight: "135px" }}>
            {hoveredRegion ? (
              (() => {
                const region = regions.find((r) => r.id === hoveredRegion)!;
                const { isNative, matchingStates } = getRegionStatus(region);
                return (
                  <div>
                    <strong style={{ fontSize: "0.85rem", color: "var(--moss)" }}>
                      {region.name}
                    </strong>
                    <p style={{ margin: "6px 0 0 0", fontSize: "0.85rem" }}>
                      {isNative ? (
                        <>
                          Cultivated in: <strong>{matchingStates.join(", ")}</strong>
                        </>
                      ) : (
                        "No registered cultivation data for this plant in this region."
                      )}
                    </p>
                  </div>
                );
              })()
            ) : (
              <div>
                <strong style={{ fontSize: "0.85rem", color: "var(--text)" }}>
                  Native states in database:
                </strong>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "8px" }}>
                  {states.map((st) => (
                    <span key={st} className="tag" style={{ fontSize: "0.75rem", padding: "2px 8px" }}>
                      {st}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
