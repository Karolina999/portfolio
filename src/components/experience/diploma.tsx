import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./diploma.module.scss";

type DiplomaProps = {
  kind: string;
  title: string;
  logo: StaticImageData;
  /** Shown on the right, for example a final grade. */
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Education entry in a double frame, like a printed diploma. */
export function Diploma({
  kind,
  title,
  logo,
  aside,
  className,
  children,
}: DiplomaProps) {
  return (
    <div className={cx(styles.paper, className)}>
      <div className={cx(styles.frame, !aside && styles.compact)}>
        <div className={styles.content}>
          <Image
            src={logo}
            alt=""
            sizes="88px"
            className={cx(styles.logo, !aside && styles.largeLogo)}
          />
          <div className={styles.text}>
            <p className="text-sm font-bold tracking-[0.16em] text-muted uppercase">
              {kind}
            </p>
            <h3 className={styles.title}>{title}</h3>
            {children}
          </div>
        </div>
        {aside}
      </div>
    </div>
  );
}
