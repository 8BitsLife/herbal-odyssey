import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { AppFrame } from "@/components/ui/AppFrame";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Sidebar } from "@/components/layout/Sidebar";
import { SideRail } from "@/components/layout/SideRail";
import { usePageTracking } from "@/app/providers/AppProviders";

export function App() {
  usePageTracking();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <AppFrame>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SideRail menuOpen={menuOpen} onMenu={() => setMenuOpen((v) => !v)} />
      <div className="app-main">
        <Header />
        <main className="content-wrap" id="main" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
      </div>

      {menuOpen && (
        <div className="drawer-root">
          <div className="drawer-backdrop" onClick={() => setMenuOpen(false)} />
          <aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="The reading room"
            onClick={(e) => {
              // navigating from a drawer link closes the drawer
              if ((e.target as HTMLElement).closest("a")) setMenuOpen(false);
            }}
          >
            <Sidebar />
          </aside>
        </div>
      )}
    </AppFrame>
  );
}
