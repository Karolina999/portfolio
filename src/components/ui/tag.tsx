import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type TagProps = {
  children: ReactNode;
};

/** Small outlined label, used for project technologies. */
export function Tag({ children }: TagProps) {
  return (
    <span className="rounded-full border-[1.5px] border-ink bg-tint px-[11px] py-[5px] text-[13px] font-bold sm:px-3 md:px-3.5 md:py-1.5 md:text-sm">
      {children}
    </span>
  );
}

type TileProps = TagProps & {
  /** Marks the core technologies. */
  highlighted?: boolean;
};

/** Larger label from the toolkit section. */
export function Tile({ children, highlighted = false }: TileProps) {
  return (
    <span
      className={cx(
        "rounded-[10px] border px-2.5 py-1.5 font-display text-sm leading-[1.2] font-semibold whitespace-nowrap transition-[translate,border-color] duration-250 hover:-translate-y-[3px] hover:border-accent motion-reduce:transition-none motion-reduce:hover:translate-none sm:rounded-xl sm:px-[13px] sm:py-2 sm:text-base md:px-3.5 md:py-[9px] md:text-[17px] lg:px-4 lg:py-2.5 lg:text-lg",
        highlighted ? "border-pink-line bg-pink" : "border-transparent bg-tint",
      )}
    >
      {children}
    </span>
  );
}
