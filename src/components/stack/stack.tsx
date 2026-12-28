import { SectionHeading } from "@/components/ui/section-heading";
import { Tile } from "@/components/ui/tag";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { stackGroups } from "./stack-data";

type StackProps = {
  content: Dictionary["stack"];
};

export function Stack({ content }: StackProps) {
  return (
    <section
      id="stack"
      className="flex scroll-mt-10 flex-col gap-[26px] py-12 sm:gap-[30px] sm:py-16 md:gap-[34px] md:py-20 lg:gap-10 lg:py-24"
    >
      <SectionHeading {...content.heading} emphasisStyle="accent" />
      <div className="grid gap-x-10 lg:grid-cols-3">
        {stackGroups.map(({ id, technologies, core }, index) => (
          <div
            key={id}
            className="flex flex-col gap-3 border-t-[1.5px] border-ink pt-3 pb-5 sm:grid sm:grid-cols-[190px_minmax(0,1fr)] sm:items-start sm:gap-x-6 sm:gap-y-2.5 sm:pt-[18px] md:grid-cols-[230px_minmax(0,1fr)] md:gap-x-8 lg:flex lg:flex-col lg:items-stretch lg:gap-[18px] lg:pt-5 lg:pb-10"
          >
            <h3 className="flex items-baseline gap-3 text-xs font-bold tracking-[0.12em] text-accent uppercase sm:pt-[9px] sm:text-[13px] sm:leading-normal md:pt-2.5 lg:pt-0">
              <span
                aria-hidden="true"
                className="font-display text-[15px] tracking-normal"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              {content.groups[id]}
            </h3>
            <ul className="flex flex-wrap gap-[7px] sm:gap-2.5">
              {technologies.map((technology) => (
                <li key={technology} className="flex">
                  <Tile coreLabel={core ? content.core : undefined}>
                    {technology}
                  </Tile>
                </li>
              ))}
            </ul>
            {id === "ai" && (
              <p className="text-sm leading-normal text-muted sm:col-start-2">
                {content.aiNote}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
