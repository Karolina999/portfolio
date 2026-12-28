import Image from "next/image";
import { cx } from "@/lib/cx";
import { BrowserWindow } from "./browser-window";
import { DatabaseDiagram } from "./database-diagram";
import type { ProjectId } from "./project-data";
import styles from "./project-preview.module.scss";
import { screens } from "./project-screens";

type ProjectPreviewProps = {
  project: ProjectId;
  /** Short version for the cards on the projects page. */
  compact?: boolean;
};

/** Main picture of the project, tilted on a coloured background. */
export function ProjectPreview({ project, compact }: ProjectPreviewProps) {
  const [screen] = screens[project];

  return (
    <div
      aria-hidden="true"
      className={cx(
        styles.preview,
        compact && styles.compact,
        project === "culinaryApi" ? "bg-blob-b" : "bg-blob-a",
      )}
    >
      <BrowserWindow className={styles.window}>
        {screen ? (
          <Image
            src={screen}
            alt=""
            sizes="380px"
            loading={compact ? "eager" : "lazy"}
            draggable={false}
            className="block h-auto w-full"
          />
        ) : (
          <DatabaseDiagram className="block w-full p-2" />
        )}
      </BrowserWindow>
    </div>
  );
}
