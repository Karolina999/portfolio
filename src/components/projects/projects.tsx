import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ProjectDeck } from "./project-deck";

type ProjectsProps = {
  content: Dictionary["projects"];
  allProjectsHref: string;
};

export function Projects({ content, allProjectsHref }: ProjectsProps) {
  const { heading, seeAll, ...deck } = content;

  return (
    <section
      id="projects"
      className="flex scroll-mt-10 flex-col gap-6 py-12 sm:gap-7 sm:py-16 md:gap-8 md:py-20 lg:gap-9 lg:py-24"
    >
      {/* On phones the button moves below the cards. */}
      <div className="contents flex-wrap items-end justify-between gap-x-6 gap-y-5 sm:flex">
        <SectionHeading {...heading} />
        <ButtonLink
          href={allProjectsHref}
          variant="secondary"
          size="md"
          className="order-1 self-center sm:order-none sm:mb-1 sm:self-auto"
        >
          {seeAll}
          <Icon name="arrow-right" />
        </ButtonLink>
      </div>
      <ProjectDeck content={deck} allProjectsHref={allProjectsHref} />
    </section>
  );
}
