"use client";

import { useEffect } from "react";
import { usePreferences } from "@/lib/preferences";

/**
 * Publishes the pointer position as --pointer-x and --pointer-y (-1 to 1), so
 * decorative shapes can drift with it in CSS.
 */
export function PointerParallax() {
  const { reduceMotion } = usePreferences();

  useEffect(() => {
    if (reduceMotion) return;
    const { style } = document.documentElement;
    let frame = 0;

    const onPointerMove = ({ clientX, clientY }: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (clientX / window.innerWidth) * 2 - 1;
        const y = (clientY / window.innerHeight) * 2 - 1;
        style.setProperty("--pointer-x", x.toFixed(3));
        style.setProperty("--pointer-y", y.toFixed(3));
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(frame);
      style.removeProperty("--pointer-x");
      style.removeProperty("--pointer-y");
    };
  }, [reduceMotion]);

  return null;
}
