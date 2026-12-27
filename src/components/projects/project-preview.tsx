import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import type { ProjectId } from "./project-data";
import styles from "./project-preview.module.scss";

function MealPlanSketch() {
  const planned = [1, 8, 12];

  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="flex items-center justify-between">
        <div className="h-3 w-[38%] rounded-md bg-ink" />
        <div className="h-[22px] w-[62px] rounded-full bg-accent" />
      </div>
      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: 15 }, (_, day) => (
          <div
            key={day}
            className={cx(
              "h-10 rounded-[10px]",
              planned.includes(day) ? "bg-pink-line" : "bg-tint",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function PipelineSketch() {
  const step = "size-[38px] flex-none";
  const action = `${step} rounded-xl border-[1.5px] border-accent bg-tint`;
  const connector = <div className="h-[3px] max-w-9 flex-1 bg-accent" />;

  return (
    <div className="flex flex-col gap-3.5 p-4">
      <div className="h-3 w-[44%] rounded-md bg-ink" />
      <div className="flex items-center justify-center py-[18px]">
        <div className={`${step} rounded-full bg-accent`} />
        {connector}
        <div className={action} />
        {connector}
        <div className={action} />
        {connector}
        <div className={`${step} rounded-full border-3 border-accent`} />
      </div>
      <div className="flex gap-2">
        <div className="h-2 flex-1 rounded-sm bg-line" />
        <div className="h-2 flex-2 rounded-sm bg-line" />
        <div className="h-2 flex-1 rounded-sm bg-pink-line" />
      </div>
    </div>
  );
}

function DocsSketch() {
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

const sketches: Record<ProjectId, ReactNode> = {
  culinaryPlanner: <MealPlanSketch />,
  buddyPlatform: <PipelineSketch />,
  buddyDocs: <DocsSketch />,
};

type ProjectPreviewProps = {
  project: ProjectId;
  caption?: string;
};

/** Simplified drawing of the project in a browser window. */
export function ProjectPreview({ project, caption }: ProjectPreviewProps) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        styles.preview,
        project === "buddyPlatform" ? "bg-blob-b" : "bg-blob-a",
      )}
    >
      <div className={styles.window}>
        <div className="flex items-center gap-1.5 border-b-2 border-ink px-3 py-[9px]">
          <i className={styles.dot} />
          <i className={styles.dot} />
          <i className={styles.dot} />
          <span className="ml-2 h-[9px] flex-1 rounded-[5px] bg-line" />
        </div>
        {sketches[project]}
      </div>
      {caption && (
        <p className="absolute right-4 bottom-2.5 -rotate-3 rounded-lg bg-surface px-2 font-hand text-lg leading-tight font-bold lg:bg-transparent lg:p-0 lg:text-xl lg:opacity-70">
          {caption}
        </p>
      )}
    </div>
  );
}
