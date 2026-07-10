import { PropsWithChildren, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "@/lib/analytics";
import { getPreferredSystem, setDocumentTheme } from "@/store/preferences";

export function AppProviders({ children }: PropsWithChildren) {
  useEffect(() => {
    setDocumentTheme(getPreferredSystem());
  }, []);

  return children;
}

export function usePageTracking() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname);
    window.scrollTo({ top: 0 });
  }, [location.pathname]);
}
