import type { ReactNode } from "react";
import { profiles } from "@/components/contact/contact-data";
import { ButtonLink } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/external-link";
import { Icon } from "@/components/ui/icon";
import { Mark } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "@/lib/cx";
import { projects } from "./project-data";
import { ProjectPreview } from "./project-preview";

const cardClass =
  "flex min-w-0 flex-col overflow-hidden rounded-[28px] border-2 border-ink";
const cardTitleClass = "font-display text-[26px] leading-[1.2] font-semibold";
const github = profiles.find(({ name }) => name === "GitHub");

type AllProjectsProps = {
  content: Dictionary["allProjects"];
  labels: Dictionary["projects"];
  breadcrumbs: ReactNode;
  /** Address of this page; projects are below it. */
  href: string;
};

/** The projects page: every project at once, without flipping cards. */
export function AllProjects({
  content,
  labels,
  breadcrumbs,
  href,
}: AllProjectsProps) {
  return (
    <div className="flex flex-col gap-7 pt-6 pb-16 sm:gap-10 lg:pb-24">
      <div className="flex flex-col gap-3 sm:gap-[18px]">
        {breadcrumbs}
        <h1 className="font-display text-[clamp(44px,7vw,84px)] leading-none font-bold tracking-[-0.03em]">
          {content.title} <Mark>{content.emphasis}</Mark>
        </h1>
        <p className="max-w-[620px] text-lg font-medium md:text-xl">
          {content.lead}
        </p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,330px),1fr))] gap-[30px]">
        {projects.map(({ id, slug, technologies, repository }, index) => {
          const { kind, title, text } = labels.items[id];

          return (
            <article
              key={id}
              className={cx(
                cardClass,
                "bg-surface",
                index % 2 === 0
                  ? "shadow-[5px_5px_0_var(--accent)]"
                  : "shadow-[5px_5px_0_var(--pink-line)]",
              )}
            >
              <ProjectPreview project={id} compact />
              <div className="flex flex-1 flex-col gap-3 px-7 pt-[26px] pb-7">
                <p className="text-sm font-medium text-muted">{kind}</p>
                <h2 className={cardTitleClass}>{title}</h2>
                <p className="text-base text-muted">{text}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {technologies.map((technology) => (
                    <li key={technology} className="flex">
                      <Tag>{technology}</Tag>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 pt-2">
                  <ButtonLink href={`${href}/${slug}`} size="sm">
                    {labels.seeProject}
                    <span className="sr-only">: {title}</span>
                    <Icon name="arrow-right" />
                  </ButtonLink>
                  <ExternalLink
                    href={repository}
                    aria-label={`${labels.viewOnGithub}: ${title}`}
                  >
                    GitHub
                  </ExternalLink>
                </div>
              </div>
            </article>
          );
        })}
        <section
          className={cx(
            cardClass,
            "justify-center gap-3 bg-blob-a px-7 pt-[26px] pb-7 shadow-[5px_5px_0_var(--pink-line)]",
          )}
        >
          <Icon name="github" size={44} strokeWidth={1.8} />
          <h2 className={cardTitleClass}>{content.more.title}</h2>
          <p className="text-base">{content.more.text}</p>
          <ButtonLink
            href={github?.href}
            target="_blank"
            rel="noopener"
            size="md"
            className="mt-1.5 self-start"
          >
            {content.more.open}
            <Icon name="arrow-up-right" />
          </ButtonLink>
        </section>
      </div>
    </div>
  );
}
