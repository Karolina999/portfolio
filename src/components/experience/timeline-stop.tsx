"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./timeline.module.scss";

type TimelineStopProps = {
  dates: string;
  current?: boolean;
  children: ReactNode;
};

/** Timeline entry that perks up while it crosses the middle of the screen. */
export function TimelineStop({ dates, current, children }: TimelineStopProps) {
  const ref = useRef<HTMLLIElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => setActive(entries[entries.length - 1].isIntersecting),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <li ref={ref} className={cx(styles.stop, active && styles.active)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={cx(styles.pin, current && styles.currentPin)}
      >
        <path
          d="M12 22.5s7.5-6.5 7.5-12.5a7.5 7.5 0 1 0-15 0c0 6 7.5 12.5 7.5 12.5z"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="10" r="2.7" />
      </svg>
      <p className={styles.stamp}>{dates}</p>
      {children}
    </li>
  );
}
