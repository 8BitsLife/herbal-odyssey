import { useEffect } from "react";

/**
 * Scroll-triggered reveal. Elements carry className="io-reveal" (and an
 * optional `--io-delay` style for stagger); this hook adds `.in` when they
 * enter the viewport. Respects prefers-reduced-motion.
 */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".io-reveal"));
    if (els.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );

    // Anything already in the viewport reveals immediately (no flash, and no
    // dependence on the observer firing in background tabs); the rest waits
    // for scroll.
    const vh = window.innerHeight || document.documentElement.clientHeight;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) {
        el.classList.add("in");
      } else {
        io.observe(el);
      }
    }
    return () => io.disconnect();
  }, []);
}
