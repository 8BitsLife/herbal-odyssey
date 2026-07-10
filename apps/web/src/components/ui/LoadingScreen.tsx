export function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-label="Loading page">
      <div className="skeleton-stack">
        <div className="skeleton" style={{ height: 14, width: "22%" }} />
        <div className="skeleton" style={{ height: 34, width: "58%" }} />
        <div className="skeleton" style={{ height: 180 }} />
        <div className="skeleton" style={{ height: 14, width: "40%" }} />
      </div>
    </div>
  );
}
