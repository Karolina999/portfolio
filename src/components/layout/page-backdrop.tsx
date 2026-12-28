import { cx } from "@/lib/cx";
import styles from "./page-backdrop.module.scss";

const contours = {
  a: "M200 40c60-10 120 20 140 70 20 50-10 80 0 130 10 50-30 110-90 120-60 10-90-30-140-40-50-10-90-60-80-120 10-60 60-60 90-100 30-40 40-55 80-60z",
  b: "M210 30c70 0 130 40 150 100s-10 90-20 140-60 100-130 100-110-30-150-80-40-110-10-160 90-100 160-100z",
  c: "M180 50c50-30 130-10 160 50s10 100-10 150-70 110-140 100-120-50-140-110-10-110 30-150 60-20 100-40z",
};

const rings = Array.from({ length: 10 }, (_, index) => 1 - index * 0.085);

const waves = Array.from({ length: 26 }, (_, i) =>
  [
    `M-20 ${30 + 7 * i}`,
    `C${360 + 4 * i} ${470 - 15 * i}`,
    `${860 - 5 * i} ${40 + 19 * i}`,
    `1460 ${250 + 8 * i}`,
  ].join(" "),
);

type ContourProps = {
  shape: keyof typeof contours;
  className: string;
};

function Contour({ shape, className }: ContourProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      strokeWidth="1.6"
      className={cx("absolute overflow-visible", className)}
    >
      {rings.map((scale) => (
        <path
          key={scale}
          d={contours[shape]}
          vectorEffect="non-scaling-stroke"
          transform={`translate(200 200) scale(${scale.toFixed(3)}) translate(-200 -200)`}
        />
      ))}
    </svg>
  );
}

/** Decorative blobs and contour lines behind the whole page. */
export function PageBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-clip"
    >
      <div
        className={cx(
          styles.float,
          "absolute -top-[210px] -left-[190px] h-[470px] w-[520px] rounded-[46%_54%_62%_38%/44%_48%_52%_56%] bg-blob-b",
        )}
      />
      <div
        className={cx(
          styles.floatBack,
          "absolute top-[640px] -left-[150px] h-[280px] w-[300px] rounded-[58%_42%_40%_60%/46%_56%_44%_54%] bg-blob-a",
        )}
      />
      <svg
        viewBox="0 0 1440 560"
        preserveAspectRatio="none"
        fill="none"
        strokeWidth="1.3"
        className={cx(
          styles.waves,
          "absolute top-[365px] left-0 h-[560px] w-full stroke-(--stroke-b)",
        )}
      >
        {waves.map((wave) => (
          <path key={wave} d={wave} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <Contour
        shape="a"
        className="top-10 -right-[260px] size-[560px] rotate-20 stroke-(--stroke-a)"
      />
      <Contour
        shape="b"
        className="top-[1700px] -left-[300px] size-[600px] -rotate-15 stroke-(--stroke-a)"
      />
      <Contour
        shape="c"
        className="top-[2650px] -right-[300px] size-[640px] rotate-40 stroke-(--stroke-b)"
      />
      <Contour
        shape="a"
        className="top-[3650px] -left-[310px] size-[620px] rotate-160 stroke-(--stroke-b)"
      />
      <Contour
        shape="b"
        className="top-[4650px] -right-[290px] size-[600px] rotate-70 stroke-(--stroke-a)"
      />
      <Contour
        shape="c"
        className="top-[5600px] -left-[300px] size-[600px] -rotate-40 stroke-(--stroke-a)"
      />
      <Contour
        shape="a"
        className="-right-[240px] -bottom-[220px] size-[620px] rotate-100 stroke-(--stroke-b)"
      />
    </div>
  );
}
