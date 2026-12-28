import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Sparkle } from "./icon";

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
  /** Marks a core technology; screen readers read this text after the name. */
  coreLabel?: string;
};

/** Larger label from the toolkit section. */
export function Tile({ children, coreLabel }: TileProps) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-[10px] border px-2.5 py-1.5 font-display text-sm leading-[1.2] font-semibold whitespace-nowrap sm:rounded-xl sm:px-[13px] sm:py-2 sm:text-base md:px-3.5 md:py-[9px] md:text-[17px] lg:px-4 lg:py-2.5 lg:text-lg",
        coreLabel
          ? "border-pink-line bg-pink"
          : "border-(--tile-edge) bg-(--tile)",
      )}
    >
      {/* The color alone does not reach everyone, so a mark repeats it. */}
      {coreLabel && <Sparkle size={11} className="flex-none text-accent" />}
      {children}
      {coreLabel && <span className="sr-only">, {coreLabel}</span>}
    </span>
  );
}
