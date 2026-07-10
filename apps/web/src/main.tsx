import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { AppProviders } from "@/app/providers/AppProviders";
import { router } from "@/app/router";
import { applyTheme, getTheme } from "@/store/theme";
import "@/styles/tailwind.css";

// restore the saved theme before first paint so there is no flash
applyTheme(getTheme());

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </React.StrictMode>,
);

// lift the boot curtain: as soon as the app has mounted, but not before the
// leaf has finished drawing (~0.9s), and instantly for reduced motion
const boot = document.getElementById("boot");
if (boot) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MIN_SHOW = reduced ? 0 : 1150;
  const wait = Math.max(0, MIN_SHOW - performance.now());
  window.setTimeout(() => {
    boot.classList.add("boot-done");
    window.setTimeout(() => boot.remove(), 550);
  }, wait);
}
