"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "@/lib/cx";
import { usePreferences } from "@/lib/preferences";
import { sectionIds } from "@/lib/sections";
import styles from "./section-nav.module.scss";
import { useActiveSection } from "./use-active-section";

type SectionNavProps = {
  label: string;
  labels: Dictionary["nav"];
};

export function SectionNav({ label, labels }: SectionNavProps) {
  const active = useActiveSection();
  const { reduceMotion, highContrast } = usePreferences();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [fade, setFade] = useState({ start: false, end: false });

  // The Toolkit section recolors the whole page while it is being read.
  const recolors = !reduceMotion && !highContrast;
  const spotlight = active === "stack" && recolors;

  // Its lights fill the screen, and a browser needs a moment to paint such a
  // layer for the first time. They are prepared once the visitor leaves the
  // first section, so they neither delay loading nor arrive late.
  const lights = active !== "top" && recolors;
  useEffect(() => {
    if (!lights) return;
    const { dataset } = document.documentElement;
    dataset.lights = "ready";
    return () => {
      delete dataset.lights;
    };
  }, [lights]);

  useEffect(() => {
    if (!spotlight) return;
    const { dataset } = document.documentElement;
    dataset.tone = "spotlight";
    return () => {
      delete dataset.tone;
    };
  }, [spotlight]);

  // Keeps the current link in view where the row scrolls sideways.
  useEffect(() => {
    const scroller = scrollerRef.current;
    const link = scroller?.querySelector<HTMLElement>("[aria-current]");
    if (!scroller || !link || scroller.scrollWidth <= scroller.clientWidth) {
      return;
    }
    scroller.scrollTo({
      left: link.offsetLeft - (scroller.clientWidth - link.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [active, reduceMotion]);

  // Fades the edges that hide more links.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const update = () => {
      const { scrollLeft, clientWidth, scrollWidth } = scroller;
      const start = scrollLeft > 4;
      const end = scrollLeft + clientWidth < scrollWidth - 4;
      setFade((previous) =>
        previous.start === start && previous.end === end
          ? previous
          : { start, end },
      );
    };

    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    scroller.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div className="sticky top-4 z-10 hidden justify-center sm:flex">
      <nav
        aria-label={label}
        className="max-w-full min-w-0 rounded-[30px] border-[1.5px] border-ink bg-surface p-1 lg:p-1.5 [box-shadow:var(--shadow)]"
      >
        <div
          ref={scrollerRef}
          className={cx(
            styles.scroller,
            fade.start && styles.fadeStart,
            fade.end && styles.fadeEnd,
          )}
        >
          {sectionIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={id === active ? "location" : undefined}
              className={styles.link}
            >
              {labels[id]}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}
