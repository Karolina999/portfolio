"use client";

import { useEffect, useState } from "react";

/** Copies a text and says so for two seconds. */
export function useCopy(text: string) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Blocked by the browser; the text on the page can still be selected.
    }
  };

  return { copied, copy };
}
