"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./highlighter.module.scss";

type HighlighterProps = {
  children: ReactNode;
};

/** Text that gets highlighted from left to right when it scrolls into view. */
export function Highlighter({ children }: HighlighterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  // Starts highlighted, so the text looks complete without JavaScript.
  const [drawn, setDrawn] = useState(true);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setDrawn(entry.isIntersecting);
        if (entry.isIntersecting) observer.disconnect();
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} data-drawn={drawn} className={styles.highlighter}>
      {children}
    </span>
  );
}
