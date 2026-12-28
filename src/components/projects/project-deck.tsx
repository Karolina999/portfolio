"use client";

import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { ButtonLink, IconButton } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/external-link";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "@/lib/cx";
import { projects } from "./project-data";
import { ProjectPreview } from "./project-preview";
import styles from "./project-deck.module.scss";

type ProjectDeckProps = {
  content: Omit<Dictionary["projects"], "heading" | "seeAll">;
  allProjectsHref: string;
};

const MIN_SWIPE = 48;
const count = projects.length;
const positions = [styles.front, styles.middle, styles.back];

/** Stack of cards: the front one is readable, the others peek out behind it. */
export function ProjectDeck({ content, allProjectsHref }: ProjectDeckProps) {
  const [active, setActive] = useState(0);
  // Card that flies to the back of the stack when moving to the next one.
  const [leaving, setLeaving] = useState<number | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  const show = (target: number) => {
    const next = (target + count) % count;
    if (next === active) return;
    setLeaving(next === (active + 1) % count ? active : null);
    setActive(next);
  };

  const startSwipe = (event: PointerEvent) => {
    swipeStart.current = { x: event.clientX, y: event.clientY };
    swiped.current = false;
  };

  const endSwipe = (event: PointerEvent) => {
    if (!swipeStart.current) return;
    const x = event.clientX - swipeStart.current.x;
    const y = event.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(x) < MIN_SWIPE || Math.abs(x) < Math.abs(y) * 1.5) return;
    swiped.current = true;
    show(active + (x < 0 ? 1 : -1));
  };

  // A mouse drag ends with a click, which must not switch the card again.
  const ignoreClickAfterSwipe = (event: MouseEvent) => {
    if (!swiped.current) return;
    swiped.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const activeTitle = content.items[projects[active].id].title;

  return (
    <>
      <div
        className={styles.deck}
        onPointerDown={startSwipe}
        onPointerUp={endSwipe}
        onPointerCancel={() => (swipeStart.current = null)}
        onClickCapture={ignoreClickAfterSwipe}
      >
        {projects.map(({ id, slug, technologies, repository }, index) => {
          const { kind, title, text } = content.items[id];
          const isActive = index === active;

          return (
            <article
              key={id}
              aria-hidden={!isActive}
              // Mouse shortcut; the buttons below do the same for everyone.
              onClick={() => show(index)}
              className={cx(
                styles.card,
                positions[(index - active + count) % count],
                index === leaving && styles.leaving,
              )}
            >
              <ProjectPreview project={id} />
              <div className="flex min-w-0 flex-1 flex-col justify-center gap-4 px-[22px] py-[26px] sm:p-8 md:p-9 lg:p-10">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-muted">{kind}</p>
                  <p
                    aria-hidden="true"
                    className="hidden font-hand text-[26px] leading-none font-bold text-accent md:block"
                  >
                    {index + 1}/{count}
                  </p>
                </div>
                <h3 className={styles.title}>{title}</h3>
                <p className="text-muted">{text}</p>
                <ul className="flex flex-wrap gap-2">
                  {technologies.map((technology) => (
                    <li key={technology} className="flex">
                      <Tag>{technology}</Tag>
                    </li>
                  ))}
                </ul>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 sm:gap-x-5">
                  <ButtonLink
                    href={`${allProjectsHref}/${slug}`}
                    size="sm"
                    tabIndex={isActive ? undefined : -1}
                  >
                    {content.seeProject}
                    <Icon name="arrow-right" className="max-sm:hidden" />
                  </ButtonLink>
                  <ExternalLink
                    href={repository}
                    tabIndex={isActive ? undefined : -1}
                    aria-label={content.viewOnGithub}
                  >
                    GitHub
                  </ExternalLink>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-3.5 md:gap-2.5 lg:gap-3">
        <IconButton
          icon="arrow-left"
          aria-label={content.previous}
          onClick={() => show(active - 1)}
        />
        <p
          aria-hidden="true"
          className="min-w-9 text-center font-hand text-[26px] leading-none font-bold text-accent md:hidden"
        >
          {active + 1}/{count}
        </p>
        <div className={styles.tabs}>
          {projects.map(({ id }, index) => (
            <button
              key={id}
              type="button"
              aria-pressed={index === active}
              onClick={() => show(index)}
              className={styles.tab}
            >
              {content.items[id].title}
            </button>
          ))}
        </div>
        <IconButton
          icon="arrow-right"
          aria-label={content.next}
          onClick={() => show(active + 1)}
        />
        <p aria-live="polite" className="sr-only">
          {`${activeTitle}, ${active + 1}/${count}`}
        </p>
      </div>
    </>
  );
}
