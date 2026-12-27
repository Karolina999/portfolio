"use client";

import { useLayoutEffect } from "react";
import { syncPreferences } from "@/lib/preferences";

type PreferencesInitProps = {
  script: string;
};

/**
 * Applies saved preferences before the first paint. The effect repeats it after
 * a language change, because React then resets the attributes on <html>.
 */
export function PreferencesInit({ script }: PreferencesInitProps) {
  useLayoutEffect(syncPreferences, []);

  return (
    <script
      // React warns about executable scripts rendered in the browser.
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
