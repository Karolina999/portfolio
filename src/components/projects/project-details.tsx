import Image from "next/image";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Mark } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "@/lib/cx";
import { BrowserWindow } from "./browser-window";
import { DatabaseDiagram } from "./database-diagram";
import type { ProjectData } from "./project-data";
import { screens } from "./project-screens";

const headingClass =
  "font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.01em] sm:text-[32px] lg:text-4xl";
const cardClass = "rounded-[28px] border-2 border-ink px-7 py-[26px]";

type ScreenProps = {
  caption: string;
  children: ReactNode;
};

function Screen({ caption, children }: ScreenProps) {
  return (
    <figure className="flex min-w-0 flex-col gap-3.5">
      <BrowserWindow>{children}</BrowserWindow>
      <figcaption className="-rotate-1 text-center font-hand text-2xl leading-tight font-bold">
        {caption}
      </figcaption>
    </figure>
  );
}

type ProjectDetailsProps = {
  project: ProjectData;
  content: Dictionary["projectDetails"];
  labels: Dictionary["projects"];
  breadcrumbs: ReactNode;
  relatedHref?: string;
};

/** Page of a single project. */
export function ProjectDetails({
  project: { id, technologies, repository },
  content,
  labels,
  breadcrumbs,
  relatedHref,
}: ProjectDetailsProps) {
  const { kind, title } = labels.items[id];
  const { lead, demoNote, features, inside, related, ...details } =
    content.items[id];
  const [mainCaption, ...captions] = details.screens;
  const [mainScreen, ...otherScreens] = screens[id];

  return (
    <div className="flex flex-col gap-14 pt-6 pb-16 sm:gap-16 lg:gap-20 lg:pb-24">
      <div
        className={cx(
          "grid items-center gap-x-14 gap-y-10",
          mainScreen && "lg:grid-cols-[1fr_1.15fr]",
        )}
      >
        <div className="flex min-w-0 flex-col items-start gap-4 sm:gap-5">
          {breadcrumbs}
          <h1 className="font-display text-[clamp(40px,5.6vw,68px)] leading-[1.05] font-bold tracking-[-0.03em]">
            <Mark>{title}</Mark>
          </h1>
          <p className="text-sm font-medium text-muted">{kind}</p>
          <p className="max-w-[620px] text-lg font-medium md:text-xl">{lead}</p>
          <ButtonLink
            href={repository}
            target="_blank"
            rel="noopener"
            size="md"
            className="mt-1.5"
          >
            <Icon name="github" />
            {labels.viewOnGithub}
          </ButtonLink>
          {demoNote && (
            <p className="max-w-[520px] text-sm text-muted">{demoNote}</p>
          )}
        </div>
        {mainScreen ? (
          <Screen caption={mainCaption}>
            <Image
              src={mainScreen}
              alt=""
              sizes="(min-width: 1024px) 600px, 100vw"
              loading="eager"
              fetchPriority="high"
              className="block h-auto w-full"
            />
          </Screen>
        ) : (
          <Screen caption={mainCaption}>
            {/* On phones the diagram scrolls sideways to stay readable. */}
            <div
              role="region"
              aria-label={mainCaption}
              tabIndex={0}
              className="overflow-x-auto p-3 sm:p-6"
            >
              <DatabaseDiagram
                label={mainCaption}
                className="block w-full min-w-[720px]"
              />
            </div>
          </Screen>
        )}
      </div>
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1.6fr_1fr]">
        <section className="flex flex-col gap-5">
          <h2 className={headingClass}>{content.features}</h2>
          <ul className="flex flex-col gap-3">
            {features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <Icon
                  name="check"
                  size={20}
                  strokeWidth={2.8}
                  className="mt-1 flex-none text-accent"
                />
                {feature}
              </li>
            ))}
          </ul>
        </section>
        <section className="flex flex-col gap-5">
          <h2 className={headingClass}>{content.technologies}</h2>
          <ul className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <li key={technology} className="flex">
                <Tag>{technology}</Tag>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="flex flex-col gap-6">
        <h2 className={headingClass}>{content.inside}</h2>
        <ul className="grid gap-[30px] md:grid-cols-3">
          {inside.map((item, index) => (
            <li
              key={item.title}
              className={cx(
                cardClass,
                "flex flex-col gap-3 bg-surface",
                index % 2 === 0
                  ? "shadow-[5px_5px_0_var(--accent)]"
                  : "shadow-[5px_5px_0_var(--pink-line)]",
              )}
            >
              <h3 className="font-display text-[22px] leading-[1.2] font-semibold">
                {item.title}
              </h3>
              <p className="text-base text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
      {otherScreens.length > 0 && (
        <section className="flex flex-col gap-6">
          <h2 className={headingClass}>{content.screens}</h2>
          <div className="grid gap-x-[30px] gap-y-9 md:grid-cols-2 lg:grid-cols-3">
            {otherScreens.map((screen, index) => (
              <Screen key={screen.src} caption={captions[index]}>
                <Image
                  src={screen}
                  alt=""
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                  className="block h-auto w-full"
                />
              </Screen>
            ))}
          </div>
        </section>
      )}
      {related && relatedHref && (
        <section
          className={cx(
            cardClass,
            "flex flex-wrap items-center justify-between gap-x-8 gap-y-5 bg-blob-a shadow-[5px_5px_0_var(--pink-line)] sm:px-9 sm:py-8",
          )}
        >
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-[26px] leading-[1.2] font-semibold">
              {related.title}
            </h2>
            <p>{related.text}</p>
          </div>
          <ButtonLink href={relatedHref} size="md">
            {related.open}
            <Icon name="arrow-right" />
          </ButtonLink>
        </section>
      )}
    </div>
  );
}
