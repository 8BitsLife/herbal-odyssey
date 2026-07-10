import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPlants } from "@/features/plants/api";
import { Plant } from "@/features/plants/types";
import { HerbariumIcon } from "@/components/ui/Icon";

type HerbariumItem = {
  plant: Plant;
  notes: string;
};

export function MyHerbariumPage() {
  const [shelfItems, setShelfItems] = useState<HerbariumItem[]>([]);
  const [updateTrigger, setUpdateTrigger] = useState(0);

  useEffect(() => {
    // Read saved slugs
    const savedSlugs: string[] = JSON.parse(localStorage.getItem("vhg-herbarium") || "[]");
    const plants = getPlants();

    const items: HerbariumItem[] = savedSlugs
      .map((slug) => {
        const plant = plants.find((p) => p.slug === slug);
        const notes = localStorage.getItem(`vhg-notes-${slug}`) || "";
        return plant ? { plant, notes } : null;
      })
      .filter((item): item is HerbariumItem => item !== null);

    setShelfItems(items);

    // Watch for updates
    const handleUpdate = () => {
      setUpdateTrigger((t) => t + 1);
    };
    window.addEventListener("vhg:herbarium-change", handleUpdate);
    return () => {
      window.removeEventListener("vhg:herbarium-change", handleUpdate);
    };
  }, [updateTrigger]);

  const removeItem = (slug: string) => {
    const savedSlugs: string[] = JSON.parse(localStorage.getItem("vhg-herbarium") || "[]");
    const updated = savedSlugs.filter((s) => s !== slug);
    localStorage.setItem("vhg-herbarium", JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("vhg:herbarium-change"));
  };

  const totalNotesWritten = shelfItems.filter((item) => item.notes.trim().length > 0).length;

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Personal collection"
        title="My Herbarium Shelf"
        description="Your personal collection of saved plants, cultivation records, and study journal entries recorded during your tour."
      />

      {/* Stats Board */}
      <section className="grid-3">
        <article className="stat-block">
          <strong>{shelfItems.length}</strong>
          <span>Herbs collected in your personal study portfolio.</span>
        </article>
        <article className="stat-block">
          <strong>{totalNotesWritten}</strong>
          <span>Detailed study diary entries logged.</span>
        </article>
        <article className="stat-block">
          <strong>{Math.min(100, Math.round((shelfItems.length / 7) * 100))}%</strong>
          <span>Total collection target progress (7 total plants in catalog).</span>
        </article>
      </section>

      {/* Saved Shelf list */}
      {shelfItems.length === 0 ? (
        <section className="card" style={{ padding: "40px 20px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
          <HerbariumIcon width={46} height={46} style={{ color: "var(--sage-dim)" }} />
          <div>
            <h3>Your Herbarium Shelf is Empty</h3>
            <p className="supporting-copy" style={{ maxWidth: "460px", margin: "6px auto 0 auto" }}>
              Explore the garden in 3D or run searches to find plants. Click the "Save to Herbarium" button on any plant profile to pin it here.
            </p>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <a className="button" href="/garden/index.html">
              Open 3D Garden
            </a>
            <Link className="button-secondary" to="/search">
              Search Plants
            </Link>
          </div>
        </section>
      ) : (
        <div className="grid-2" style={{ gap: "20px" }}>
          {shelfItems.map(({ plant, notes }) => (
            <article key={plant.slug} className="card" style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                <div>
                  <p className="eyebrow" style={{ color: "var(--moss)" }}>{plant.primarySystem}</p>
                  <h3 style={{ margin: "4px 0 0 0" }}>{plant.commonName}</h3>
                  <small style={{ fontStyle: "italic", color: "var(--muted)" }}>{plant.botanicalName}</small>
                </div>
                <button
                  onClick={() => removeItem(plant.slug)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--clay)",
                    fontSize: "0.8rem",
                    fontWeight: "bold",
                    cursor: "pointer",
                    padding: "4px 8px"
                  }}
                >
                  Unsave 🗑️
                </button>
              </div>

              <p className="supporting-copy" style={{ fontSize: "0.85rem", margin: "10px 0" }}>
                {plant.summary}
              </p>

              {/* Study Notes snippet */}
              <div className="system-panel" style={{ margin: "10px 0", padding: "10px", flex: 1, display: "flex", flexDirection: "column", background: "rgba(255,255,255,0.4)" }}>
                <strong style={{ fontSize: "0.75rem", color: "var(--muted)", textTransform: "uppercase" }}>
                  Study Journal Entry
                </strong>
                <p style={{ margin: "4px 0 0 0", fontSize: "0.85rem", fontStyle: notes ? "normal" : "italic", color: notes ? "var(--text)" : "var(--muted)", overflowY: "auto", maxHeight: "80px" }}>
                  {notes ? notes : "No personal notes written yet. Open profile to add notes."}
                </p>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "14px" }}>
                <div style={{ display: "flex", gap: "6px" }}>
                  {plant.uses.slice(0, 2).map((u) => (
                    <span key={u} className="tag" style={{ fontSize: "0.7rem", padding: "2px 6px" }}>{u}</span>
                  ))}
                </div>
                <Link
                  className="text-link"
                  to={`/plants/${plant.slug}`}
                  style={{ fontSize: "0.85rem", fontWeight: "bold", color: "var(--moss)" }}
                >
                  Open Study Profile →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
