import { useSyncExternalStore } from "react";
import { ayushSystems } from "@/lib/constants";

const storageKey = "vhg-preferred-system";

export function getPreferredSystem() {
  if (typeof window === "undefined") {
    return ayushSystems[0];
  }

  return window.localStorage.getItem(storageKey) ?? ayushSystems[0];
}

export function setDocumentTheme(system: string) {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.dataset.system = system.toLowerCase();
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener("vhg:preference-change", handler as EventListener);

  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(
      "vhg:preference-change",
      handler as EventListener,
    );
  };
}

export function useUserPreferences() {
  const selectedSystem = useSyncExternalStore(
    subscribe,
    getPreferredSystem,
    getPreferredSystem,
  );

  return {
    systems: ["All systems", ...ayushSystems],
    selectedSystem,
    setSelectedSystem(system: string) {
      if (typeof window === "undefined") {
        return;
      }

      window.localStorage.setItem(storageKey, system);
      setDocumentTheme(system);
      window.dispatchEvent(new CustomEvent("vhg:preference-change"));
    },
  };
}
