import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "@/lib/cx";

const circles = {
  experience:
    "M12 40C2 20 40 2 84 4s64 16 58 34-44 26-84 22S8 44 16 26 66 0 104 6",
  english:
    "M140 34C146 14 104 2 62 4S0 20 8 40s50 22 88 18 50-18 40-34S84 2 44 10",
};

type StatProps = {
  value: string;
  label: string;
  circle: string;
};

function Stat({ value, label, circle }: StatProps) {
  return (
    <li className="flex items-center gap-4">
      <span className="relative px-[22px] py-2 font-display text-[38px] leading-none font-bold text-accent sm:text-[42px] md:text-[46px] lg:text-[52px]">
        {value}
        <svg
          aria-hidden="true"
          viewBox="0 0 150 64"
          preserveAspectRatio="none"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="absolute inset-0 size-full overflow-visible stroke-pink-line"
        >
          <path vectorEffect="non-scaling-stroke" d={circle} />
        </svg>
      </span>{" "}
      <span className="max-w-[190px] font-hand text-[22px] leading-[1.1] font-medium sm:text-[23px] md:text-[25px]">
        {label}
      </span>
    </li>
  );
}

type StatsProps = {
  labels: Dictionary["about"]["stats"];
  className?: string;
};

export function Stats({ labels, className }: StatsProps) {
  return (
    <ul
      className={cx(
        "flex flex-col gap-3.5 pt-2 sm:flex-row sm:flex-wrap sm:gap-x-9 sm:gap-y-5 xl:gap-[18px] xl:pt-0",
        className,
      )}
    >
      <Stat value="4+" label={labels.experience} circle={circles.experience} />
      <Stat value="C1" label={labels.english} circle={circles.english} />
    </ul>
  );
}
