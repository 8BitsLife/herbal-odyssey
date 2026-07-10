export function trackPageView(page: string) {
  if (typeof window !== "undefined") {
    console.info(`[analytics] page_view: ${page}`);
  }
}

export function trackInteraction(name: string) {
  if (typeof window !== "undefined") {
    console.info(`[analytics] interaction: ${name}`);
  }
}
