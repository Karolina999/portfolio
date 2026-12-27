import type { ReactNode } from "react";
import styles from "./status-pill.module.scss";

type StatusPillProps = {
  children: ReactNode;
};

export function StatusPill({ children }: StatusPillProps) {
  return (
    <span className="inline-flex -rotate-2 items-center gap-2.5 rounded-full border-2 border-ink bg-surface py-1.5 pr-[13px] pl-2.5 text-[13px] font-bold shadow-[3px_3px_0_var(--success)] sm:py-[7px] sm:pr-3.5 sm:pl-[11px] sm:text-sm md:py-2 md:pr-4 md:pl-3 lg:py-[9px] lg:pr-[18px] lg:pl-3.5 lg:text-[15px]">
      <span aria-hidden="true" className={styles.dot} />
      {children}
    </span>
  );
}
