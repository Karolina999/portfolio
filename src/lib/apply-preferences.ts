export const textSizes = ["100", "112", "125"] as const;

export type TextSize = (typeof textSizes)[number];

export type Preferences = {
  theme: "light" | "dark";
  highContrast: boolean;
  reduceMotion: boolean;
  plainFont: boolean;
  textSize: TextSize;
};

/** Only explicit choices are stored; everything else follows the system. */
export type StoredPreferences = Partial<Preferences>;

export const STORAGE_KEY = "portfolio-preferences";

/**
 * Writes preferences to data attributes on <html>, where the styles read them.
 * It also runs as an inline script before the first paint, so it must not use
 * anything from outside its own body.
 */
export function applyPreferences(stored: StoredPreferences) {
  const matches = (query: string) => window.matchMedia(query).matches;
  const { dataset } = document.documentElement;
  const theme =
    stored.theme ??
    (matches("(prefers-color-scheme: dark)") ? "dark" : "light");
  const highContrast =
    stored.highContrast ?? matches("(prefers-contrast: more)");
  const reduceMotion =
    stored.reduceMotion ?? matches("(prefers-reduced-motion: reduce)");

  dataset.theme = theme === "dark" ? "dark" : "light";
  dataset.contrast = highContrast ? "high" : "normal";
  dataset.motion = reduceMotion ? "reduce" : "full";
  dataset.font = stored.plainFont ? "plain" : "default";
  dataset.text = stored.textSize || "100";
}

export const preferencesScript = `(function () {
  var stored = {};
  try { stored = JSON.parse(localStorage.getItem("${STORAGE_KEY}")) || {}; } catch (error) {}
  (${applyPreferences.toString()})(stored);
})();`;
