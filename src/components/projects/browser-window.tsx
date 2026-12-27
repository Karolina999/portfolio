import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type BrowserWindowProps = {
  children: ReactNode;
  className?: string;
};

/** Drawn browser window around a picture of a project. */
export function BrowserWindow({ children, className }: BrowserWindowProps) {
  return (
    <div
      className={cx(
        "overflow-hidden rounded-[14px] border-2 border-ink bg-surface shadow-[5px_5px_0_var(--ink)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="flex items-center gap-1.5 border-b-2 border-ink px-3 py-[9px]"
      >
        {[1, 2, 3].map((dot) => (
          <i
            key={dot}
            className="size-[9px] rounded-full border-[1.5px] border-ink"
          />
        ))}
        <span className="ml-2 h-[9px] flex-1 rounded-[5px] bg-line" />
      </div>
      {children}
    </div>
  );
}
