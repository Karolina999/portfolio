import type { ReactNode } from "react";
import styles from "./status.module.scss";

type StatusProps = {
  children: ReactNode;
};

/** A plain line of text; a frame would make it look like a button. */
export function Status({ children }: StatusProps) {
  return (
    <span className="inline-flex items-center gap-2.5 font-bold">
      <span aria-hidden="true" className={styles.dot} />
      {children}
    </span>
  );
}
