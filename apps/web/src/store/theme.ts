import { useSyncExternalStore } from "react";

/* Site-wide visual themes. "herbarium" is the original dark codex and stays
   the default; "golden-hour" is the warm sunset light theme. Applied as a
   data-theme attribute on <html>, persisted in localStorage. */

export type ThemeId = "herbarium" | "golden-hour" | "rain-forest" | "first-snow" | "autumn";

const KNOWN_THEMES: ThemeId[] = ["herbarium", "golden-hour", "rain-forest", "first-snow", "autumn"];

export const THEMES: {
  id: ThemeId;
  name: string;
  note: string;
  colors: string[];
}[] = [
  {
    id: "herbarium",
    name: "Midnight Grove",
    note: "The original",
    colors: ["#0b1410", "#efe9db", "#d8a13a", "#2f6b46"],
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    note: "Sunset light",
    colors: ["#f6ead0", "#2b3323", "#b0791d", "#e8842f"],
  },
  {
    id: "rain-forest",
    name: "Rain Forest",
    note: "Monsoon canopy",
    colors: ["#06100b", "#e9f2ea", "#4fd47e", "#2f8f52"],
  },
  {
    id: "first-snow",
    name: "First Snow",
    note: "Winter dusk",
    colors: ["#0c141c", "#eaf1f7", "#8fc7e8", "#3d7a63"],
  },
  {
    id: "autumn",
    name: "Autumn Ember",
    note: "Amber & ember",
    colors: ["#170d08", "#f6ece0", "#ec6f2e", "#b83218"],
  },
];

const storageKey = "vhg-theme";

export function getTheme(): ThemeId {
  if (typeof window === "undefined") return "herbarium";
  const stored = window.localStorage.getItem(storageKey) as ThemeId | null;
  return stored && KNOWN_THEMES.includes(stored) ? stored : "herbarium";
}

export function applyTheme(theme: ThemeId) {
  if (typeof document === "undefined") return;
  if (theme === "herbarium") {
    // default theme carries no attribute — the base stylesheet is untouched
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme;
  }
}

export function setTheme(theme: ThemeId) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey, theme);
  applyTheme(theme);
  window.dispatchEvent(new CustomEvent("vhg:theme-change"));
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => undefined;
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener("vhg:theme-change", handler as EventListener);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("vhg:theme-change", handler as EventListener);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, getTheme);
  return { theme, setTheme };
}
