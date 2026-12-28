"use client";

import { useState } from "react";
import { IconButton } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "@/lib/cx";
import styles from "./notes.module.scss";

type NotesProps = {
  notes: Dictionary["about"]["notes"];
  previousLabel: string;
  nextLabel: string;
};

/** Sticky notes in a grid. On phones they form a pile to flip through. */
export function Notes({ notes, previousLabel, nextLabel }: NotesProps) {
  const [top, setTop] = useState(0);
  const [peeled, setPeeled] = useState<number>();
  const count = notes.length;

  const showNext = () => {
    setPeeled(top);
    setTop((top + 1) % count);
  };
  const showPrevious = () => {
    setPeeled(undefined);
    setTop((top + count - 1) % count);
  };

  return (
    <div>
      <ul className={styles.notes} onClick={showNext}>
        {notes.map(({ title, text }, index) => (
          <li
            key={title}
            data-depth={(index - top + count) % count}
            className={cx(styles.note, index === peeled && styles.peeled)}
          >
            {/* Room for two lines, so the texts below start level. */}
            <h3 className="flex min-h-[2.1em] items-center font-hand text-[21px] leading-[1.05] font-bold tracking-[0.04em] uppercase [-webkit-text-stroke:0.4px] lg:text-[22px]">
              {title}
            </h3>
            <p className="text-base leading-normal font-medium text-note-muted">
              {text}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-[34px] flex items-center justify-center gap-3.5 sm:hidden">
        <IconButton
          icon="arrow-left"
          aria-label={previousLabel}
          onClick={showPrevious}
        />
        <span
          aria-hidden="true"
          className="min-w-9 text-center font-hand text-[26px] leading-none font-bold text-accent"
        >
          {top + 1}/{count}
        </span>
        <IconButton
          icon="arrow-right"
          aria-label={nextLabel}
          onClick={showNext}
        />
      </div>
    </div>
  );
}
