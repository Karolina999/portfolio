import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { CopyMarkdown } from "./copy-markdown";

type MarkdownPageProps = {
  content: Dictionary["markdown"];
  text: string;
  file: { href: string; name: string };
  breadcrumbs: ReactNode;
};

/** The site as plain text, to copy or download. */
export function MarkdownPage({
  content,
  text,
  file,
  breadcrumbs,
}: MarkdownPageProps) {
  return (
    <div className="flex flex-col gap-7 pt-6 pb-16 lg:pb-24">
      <div className="flex flex-col gap-3 sm:gap-[18px]">
        {breadcrumbs}
        <h1 className="font-display text-[clamp(36px,5vw,56px)] leading-[1.05] font-bold tracking-[-0.02em]">
          {content.title}
        </h1>
        <p className="max-w-[620px] text-muted">{content.lead}</p>
      </div>
      <div className="flex flex-wrap gap-3.5">
        <CopyMarkdown
          text={text}
          label={content.copy}
          copiedLabel={content.copied}
        />
        <ButtonLink
          href={file.href}
          download={file.name}
          variant="secondary"
          size="md"
        >
          <Icon name="download" />
          {content.download}
        </ButtonLink>
      </div>
      <pre className="rounded-2xl border-[1.5px] border-ink bg-surface p-5 font-mono text-sm leading-[1.7] wrap-anywhere whitespace-pre-wrap sm:p-8">
        {text}
      </pre>
    </div>
  );
}
