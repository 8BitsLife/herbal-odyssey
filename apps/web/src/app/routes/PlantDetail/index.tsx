import { Navigate, useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { CitationChip } from "@/components/plant/CitationChip";
import { SafetyBanner } from "@/components/plant/SafetyBanner";
import { SystemUsageTabs } from "@/components/plant/SystemUsageTabs";
import { IndiaDistributionMap } from "@/components/map/IndiaDistributionMap";
import { PlantCard } from "@/components/plant/PlantCard";
import { getPlantBySlug, getRelatedPlants } from "@/features/plants/api";
import { has3dModel, model3dUrl } from "@/features/plants/models3d";
import { CheckIcon, PlusIcon, CubeIcon, CloseIcon, MaximizeIcon } from "@/components/ui/Icon";

export function PlantDetailPage() {
  const { slug = "" } = useParams();
  const plant = getPlantBySlug(slug);
  const relatedPlants = getRelatedPlants(slug);

  const [isSaved, setIsSaved] = useState(false);
  const [notes, setNotes] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  const [show3d, setShow3d] = useState(false);
  const [showPhoto, setShowPhoto] = useState(false);

  // A pre-built interactive model exists for a subset of plants.
  const model3d = has3dModel(slug);

  // Fullscreen photo view — available for every plant that has a photo.
  const canFullscreenPhoto = Boolean(plant?.image);

  // Esc closes an open overlay; lock body scroll while either is open.
  useEffect(() => {
    if (!show3d && !showPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setShow3d(false);
      setShowPhoto(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [show3d, showPhoto]);

  // reset overlays when navigating between plants
  useEffect(() => {
    setShow3d(false);
    setShowPhoto(false);
  }, [slug]);

  // Check saved state and load notes on mount/slug change
  useEffect(() => {
    if (!plant) return;

    // Herbarium list
    const herbarium = JSON.parse(localStorage.getItem("vhg-herbarium") || "[]");
    setIsSaved(herbarium.includes(plant.slug));

    // Personal notes
    const savedNotes = localStorage.getItem(`vhg-notes-${plant.slug}`) || "";
    setNotes(savedNotes);
    setSaveStatus("");

    // Track viewed list for learning quests
    const viewed = JSON.parse(localStorage.getItem("vhg-viewed") || "[]");
    if (!viewed.includes(plant.slug)) {
      viewed.push(plant.slug);
      localStorage.setItem("vhg-viewed", JSON.stringify(viewed));
      window.dispatchEvent(new CustomEvent("vhg:quest-update"));
    }
  }, [slug, plant]);

  if (!plant) {
    return <Navigate to="/search" replace />;
  }

  // Toggle Save to Herbarium
  const toggleSave = () => {
    const herbarium = JSON.parse(localStorage.getItem("vhg-herbarium") || "[]");
    let updated: string[];

    if (isSaved) {
      updated = herbarium.filter((s: string) => s !== plant.slug);
      setIsSaved(false);
      setSaveStatus("Removed from Herbarium");
    } else {
      updated = [...herbarium, plant.slug];
      setIsSaved(true);
      setSaveStatus("Added to Herbarium shelf!");
    }

    localStorage.setItem("vhg-herbarium", JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("vhg:herbarium-change"));
    setTimeout(() => setSaveStatus(""), 2500);
  };

  // Save notes
  const handleSaveNotes = () => {
    localStorage.setItem(`vhg-notes-${plant.slug}`, notes);
    setSaveStatus("Notes saved successfully!");
    setTimeout(() => setSaveStatus(""), 2500);
  };

  // Full-bleed image hero with overlaid text; plants without a photo fall back
  // to the standard card.
  const immersiveHero = Boolean(plant.image);

  const saveButton = (
    <button
      onClick={toggleSave}
      className={isSaved ? "button-secondary" : "button"}
      aria-pressed={isSaved}
      style={{
        padding: "9px 16px",
        fontSize: "0.85rem",
        ...(isSaved
          ? { borderColor: "var(--line-gold)", color: "var(--turmeric)" }
          : {}),
      }}
    >
      {isSaved ? (
        <>
          <CheckIcon width={15} height={15} /> In your Herbarium
        </>
      ) : (
        <>
          <PlusIcon width={15} height={15} /> Save to Herbarium
        </>
      )}
    </button>
  );

  const view3dButton = model3d ? (
    <button
      onClick={() => setShow3d(true)}
      className="btn-3d"
      aria-haspopup="dialog"
    >
      <CubeIcon width={15} height={15} /> View in 3D
    </button>
  ) : null;

  const actions = (
    <div className="detail-action-row">
      {view3dButton}
      {saveButton}
    </div>
  );

  return (
    <div className="page-stack" style={{ gap: "24px" }}>
      
      {/* Header: immersive full-bleed experiment vs. standard card */}
      {immersiveHero ? (
        <section className="detail-immersive">
          <img src={plant.image} alt={plant.commonName} />
          <div className="detail-immersive-actions">{actions}</div>
          {canFullscreenPhoto && (
            <button
              className="photo-fs-btn"
              onClick={() => setShowPhoto(true)}
              aria-haspopup="dialog"
              title="View full photo"
            >
              <MaximizeIcon width={16} height={16} />
              <span>Full photo</span>
            </button>
          )}
          <div className="detail-immersive-content">
            <p className="eyebrow">Primary tradition · {plant.primarySystem}</p>
            <h1>{plant.commonName}</h1>
            <p className="latin-name">{plant.botanicalName}</p>
            <p className="summary">{plant.summary}</p>
            <div className="tag-row" style={{ marginTop: "8px" }}>
              <span
                className="tag"
                style={{
                  background: "var(--turmeric-soft)",
                  color: "var(--turmeric)",
                  borderColor: "var(--line-gold)",
                }}
              >
                {plant.heroMetric}
              </span>
              {plant.uses.map((use) => (
                <span key={use} className="tag">
                  {use}
                </span>
              ))}
            </div>
          </div>
        </section>
      ) : (
      <section className="card" style={{ position: "relative" }}>
        {/* Floating Actions */}
        <div style={{ position: "absolute", top: "20px", right: "20px", display: "flex", gap: "10px" }}>
          {actions}
        </div>

        {plant.image ? (
          <div className="detail-hero-img">
            <img src={plant.image} alt={plant.commonName} />
            <span className="detail-hero-tag">{plant.primarySystem}</span>
          </div>
        ) : null}

        <p className="eyebrow">Primary tradition · {plant.primarySystem}</p>
        <h1 className="section-title" style={{ margin: "6px 0" }}>{plant.commonName}</h1>
        <p className="latin-name" style={{ fontStyle: "italic", color: "var(--muted)", margin: "0 0 14px 0" }}>
          {plant.botanicalName}
        </p>
        
        <p style={{ fontSize: "1.05rem", lineHeight: "1.5", margin: "14px 0" }}>{plant.summary}</p>
        
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "0.85rem", fontWeight: "bold", color: "var(--muted)" }}>Signature metric:</span>
          <span style={{ background: "var(--turmeric-soft)", color: "var(--turmeric)", border: "1px solid var(--line-gold)", padding: "4px 10px", borderRadius: "20px", fontSize: "0.85rem", fontWeight: 600 }}>
            {plant.heroMetric}
          </span>
        </div>

        <div className="tag-row" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "16px" }}>
          {plant.uses.map((use) => (
            <span key={use} className="tag">
              {use}
            </span>
          ))}
        </div>
      </section>
      )}

      {/* Safety Alert Banner */}
      <SafetyBanner note={plant.safetyNote} />

      {/* Multi-system preparation tabs */}
      <SystemUsageTabs systems={plant.systems} />

      {/* Indian Cultivation Map */}
      <IndiaDistributionMap states={plant.habitatStates} />

      {/* Interactive Study Diary / Notes */}
      <section className="card">
        <div className="card-header">
          <p className="eyebrow">Interactive research</p>
          <h3>Study Notes Diary</h3>
        </div>
        <p className="supporting-copy">
          Write down your learning notes, preparation observations, or dosage research for this plant. Saved locally on your device.
        </p>
        
        <div className="stack" style={{ gap: "10px", marginTop: "14px" }}>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Type your notes here... (e.g. My grandmother used Tulsi tea with honey for acute wet coughs, very effective!)"
            style={{
              width: "100%",
              minHeight: "120px",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid var(--border)",
              background: "var(--panel-2)",
              color: "var(--parchment)",
              fontSize: "0.95rem",
              fontFamily: "inherit"
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--leaf)", fontWeight: "600" }} aria-live="polite">
              {saveStatus}
            </span>
            <button className="button" onClick={handleSaveNotes} style={{ padding: "8px 18px", fontSize: "0.85rem" }}>
              Save Notes
            </button>
          </div>
        </div>
      </section>

      {/* Citation trail */}
      <section className="card">
        <div className="card-header">
          <p className="eyebrow">Evidence trails</p>
          <h3>Citation trail</h3>
        </div>
        <div className="tag-row" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" }}>
          {plant.citations.map((citation) => (
            <CitationChip key={citation} label={citation} />
          ))}
        </div>
      </section>

      {/* Related botanical species */}
      <section>
        <div className="section-header">
          <div>
            <p className="eyebrow">Related plants</p>
            <h2 className="section-title">Continue exploring</h2>
          </div>
        </div>
        <div className="grid-2">
          {relatedPlants.map((relatedPlant) => (
            <PlantCard key={relatedPlant.id} plant={relatedPlant} />
          ))}
        </div>
      </section>

      {/* Fullscreen photo overlay */}
      {showPhoto && plant.image && (
        <div
          className="photo-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`${plant.commonName} full photograph`}
          onClick={() => setShowPhoto(false)}
        >
          <button
            className="photo-overlay-close"
            onClick={() => setShowPhoto(false)}
            aria-label="Close full photo"
          >
            <CloseIcon width={20} height={20} />
          </button>
          <figure className="photo-overlay-fig" onClick={(e) => e.stopPropagation()}>
            <img src={plant.image} alt={plant.commonName} />
            <figcaption>
              {plant.commonName} · <em>{plant.botanicalName}</em>
            </figcaption>
          </figure>
        </div>
      )}

      {/* Interactive 3D model overlay */}
      {show3d && model3d && (
        <div
          className="model3d-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`${plant.commonName} interactive 3D model`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setShow3d(false);
          }}
        >
          <div className="model3d-frame">
            <div className="model3d-bar">
              <span className="model3d-title">
                <CubeIcon width={16} height={16} />
                {plant.commonName} · <em>{plant.botanicalName}</em> — 3D specimen
              </span>
              <button
                className="model3d-close"
                onClick={() => setShow3d(false)}
                aria-label="Close 3D view"
              >
                <CloseIcon width={18} height={18} />
              </button>
            </div>
            <iframe
              className="model3d-iframe"
              src={model3dUrl(plant.slug)}
              title={`${plant.commonName} interactive 3D model`}
              loading="lazy"
            />
          </div>
        </div>
      )}

    </div>
  );
}
