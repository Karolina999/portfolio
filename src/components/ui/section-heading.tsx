import type { ReactNode } from "react";

type MarkProps = {
  children: ReactNode;
};

/** Text with a highlighter stroke behind it. */
export function Mark({ children }: MarkProps) {
  return (
    <span className="box-decoration-clone bg-[linear-gradient(transparent_54%,var(--highlight)_54%,var(--highlight)_92%,transparent_92%)] px-[0.1em]">
      {children}
    </span>
  );
}

type SectionHeadingProps = {
  title: string;
  /** Last words of the title, shown with a highlighter. */
  emphasis: string;
};

export function SectionHeading({ title, emphasis }: SectionHeadingProps) {
  return (
    <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.02em] sm:text-4xl md:text-[42px] lg:text-5xl">
      {title} <Mark>{emphasis}</Mark>
    </h2>
  );
}
