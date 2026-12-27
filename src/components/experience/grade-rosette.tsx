type GradeRosetteProps = {
  grade: string;
  label: string;
};

const scallops = {
  cx: 60,
  cy: 56,
  r: 44,
  strokeLinecap: "round",
  strokeDasharray: "0.1 17.18",
} as const;

export function GradeRosette({ grade, label }: GradeRosetteProps) {
  return (
    <p className="flex flex-[1_1_100%] items-center gap-3 font-hand text-[22px] leading-[1.05] font-bold sm:text-2xl lg:flex-auto lg:flex-col lg:gap-0.5">
      <svg
        role="img"
        aria-label={grade}
        viewBox="0 0 120 144"
        className="h-[77px] w-16 rotate-6 stroke-ink lg:h-[134px] lg:w-28"
      >
        <g className="fill-pink-line" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M40 84l-12 56 20-12 12 14 8-58z" />
          <path d="M80 84l12 56-20-12-12 14-6-58z" />
        </g>
        <circle {...scallops} fill="none" strokeWidth="15" />
        <circle
          {...scallops}
          strokeWidth="12"
          className="fill-accent stroke-accent"
        />
        <circle
          cx="60"
          cy="56"
          r="34"
          fill="none"
          strokeWidth="1.5"
          strokeDasharray="3 4"
          className="stroke-bg"
        />
        <text
          x="60"
          y="67"
          textAnchor="middle"
          fontSize="32"
          className="fill-bg stroke-none font-display font-bold"
        >
          {grade}
        </text>
      </svg>
      {label}
    </p>
  );
}
