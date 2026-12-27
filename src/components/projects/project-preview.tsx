import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import culinaryPlanner from "@/assets/projects/culinary-planner.webp";
import { cx } from "@/lib/cx";
import type { ProjectId } from "./project-data";
import styles from "./project-preview.module.scss";

function GallerySketch() {
  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="h-3 w-[44%] rounded-md bg-ink" />
      <div className="grid grid-cols-3 gap-2.5">
        {["bg-accent", "bg-tint", "bg-pink-line"].map((color) => (
          <div key={color} className="flex flex-col gap-2">
            <div className={`h-[70px] rounded-[10px] ${color}`} />
            <div className="h-2 rounded-sm bg-line" />
            <div className="h-2 w-3/5 rounded-sm bg-line" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ArticleSketch() {
  return (
    <div className="flex gap-3.5 p-4">
      <div className="flex w-[26%] flex-none flex-col gap-[9px]">
        <div className="h-2 rounded-sm bg-accent" />
        {["w-full", "w-4/5", "w-full", "w-[70%]", "w-full"].map(
          (width, index) => (
            <div key={index} className={`${width} h-2 rounded-sm bg-line`} />
          ),
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5">
        <div className="h-3.5 w-[62%] rounded-[7px] bg-ink" />
        <div className="h-[7px] rounded-sm bg-line" />
        <div className="h-[7px] w-[92%] rounded-sm bg-line" />
        <div className="h-[7px] w-[74%] rounded-sm bg-line" />
        <div className="mt-1 h-11 rounded-[10px] border-[1.5px] border-pink-line bg-tint" />
      </div>
    </div>
  );
}

const screenshots: Partial<Record<ProjectId, StaticImageData>> = {
  culinaryPlanner,
};

const sketches: Partial<Record<ProjectId, ReactNode>> = {
  placeholderOne: <GallerySketch />,
  placeholderTwo: <ArticleSketch />,
};

type ProjectPreviewProps = {
  project: ProjectId;
  /** Shown only with a drawing. */
  caption?: string;
  /** Short version for the cards on the projects page. */
  compact?: boolean;
};

/** Browser window with a screenshot of the project, or a drawing if there is none. */
export function ProjectPreview({
  project,
  caption,
  compact,
}: ProjectPreviewProps) {
  const screenshot = screenshots[project];

  return (
    <div
      aria-hidden="true"
      className={cx(
        styles.preview,
        compact && styles.compact,
        project === "placeholderOne" ? "bg-blob-b" : "bg-blob-a",
      )}
    >
      <div className={styles.window}>
        <div className="flex items-center gap-1.5 border-b-2 border-ink px-3 py-[9px]">
          <i className={styles.dot} />
          <i className={styles.dot} />
          <i className={styles.dot} />
          <span className="ml-2 h-[9px] flex-1 rounded-[5px] bg-line" />
        </div>
        {screenshot ? (
          <Image
            src={screenshot}
            alt=""
            sizes="380px"
            loading={compact ? "eager" : "lazy"}
            draggable={false}
            className="block h-auto w-full"
          />
        ) : (
          sketches[project]
        )}
      </div>
      {caption && !screenshot && (
        <p
          className={cx(
            "absolute right-4 bottom-2.5 -rotate-3 rounded-lg bg-surface px-2 font-hand text-lg leading-tight font-bold",
            !compact && "lg:bg-transparent lg:p-0 lg:text-xl lg:opacity-70",
          )}
        >
          {caption}
        </p>
      )}
    </div>
  );
}
