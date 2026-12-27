import { cx } from "@/lib/cx";

type SignatureProps = {
  className?: string;
};

/** Handwritten name with an underline, used in the header and footer. */
export function Signature({ className }: SignatureProps) {
  return (
    <span
      className={cx(
        "relative block w-max -rotate-3 font-hand leading-none font-bold text-ink",
        className,
      )}
    >
      Karolina Średniawa
      <svg
        aria-hidden="true"
        viewBox="0 0 220 14"
        preserveAspectRatio="none"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="absolute -bottom-[9px] left-0 h-[11px] w-full stroke-pink-line"
      >
        <path
          vectorEffect="non-scaling-stroke"
          d="M3 9c40-8 90-8 150-3-30 0-50 2-70 6 40-3 80-4 134-2"
        />
      </svg>
    </span>
  );
}
