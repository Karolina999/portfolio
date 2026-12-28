import { useSyncExternalStore } from "react";
import {
  applyPreferences,
  STORAGE_KEY,
  textSizes,
  type Preferences,
  type StoredPreferences,
} from "./apply-preferences";

const defaults: Preferences = {
  theme: "light",
  highContrast: false,
  reduceMotion: false,
  plainFont: false,
  textSize: "100",
};

const listeners = new Set<() => void>();
let stored: StoredPreferences | undefined;
let snapshot: Preferences | undefined;

function readStored(): StoredPreferences {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

function readDocument(): Preferences {
  const { dataset } = document.documentElement;
  return {
    theme: dataset.theme === "dark" ? "dark" : "light",
    highContrast: dataset.contrast === "high",
    reduceMotion: dataset.motion === "reduce",
    plainFont: dataset.font === "plain",
    textSize: textSizes.find((size) => size === dataset.text) ?? "100",
  };
}

/** Applies the saved preferences to the document and notifies components. */
export function syncPreferences() {
  stored ??= readStored();
  applyPreferences(stored);
  snapshot = readDocument();
  listeners.forEach((listener) => listener());
}

const systemQueries = [
  "(prefers-color-scheme: dark)",
  "(prefers-contrast: more)",
  "(prefers-reduced-motion: reduce)",
];

/** Follows changes of the system settings while the page is open. */
export function followSystem() {
  const queries = systemQueries.map((query) => window.matchMedia(query));
  queries.forEach((query) => query.addEventListener("change", syncPreferences));
  return () =>
    queries.forEach((query) =>
      query.removeEventListener("change", syncPreferences),
    );
}

function save(next: StoredPreferences) {
  stored = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked; the choice then lasts until the page reloads.
  }
  syncPreferences();
}

export function updatePreferences(patch: StoredPreferences) {
  save({ ...(stored ?? readStored()), ...patch });
}

/** Clears accessibility choices and keeps the color theme. */
export function resetAccessibility() {
  const { theme } = stored ?? readStored();
  save(theme ? { theme } : {});
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function usePreferences(): Preferences {
  return useSyncExternalStore(
    subscribe,
    () => (snapshot ??= readDocument()),
    () => defaults,
  );
}
