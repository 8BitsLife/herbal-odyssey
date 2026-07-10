export const supportedLocales = ["en", "hi", "ta", "te", "bn", "ur"] as const;

export function getDefaultLocale() {
  return supportedLocales[0];
}
