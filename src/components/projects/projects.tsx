import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ProjectDeck } from "./project-deck";

type ProjectsProps = {
  content: Dictionary["projects"];
};

export function Projects({ content }: ProjectsProps) {
  const { heading, ...deck } = content;

  return (
    <section
      id="projects"
      className="flex scroll-mt-10 flex-col gap-6 py-12 sm:gap-7 sm:py-16 md:gap-8 md:py-20 lg:gap-9 lg:py-24"
    >
      <SectionHeading {...heading} />
      <ProjectDeck content={deck} />
    </section>
  );
}
