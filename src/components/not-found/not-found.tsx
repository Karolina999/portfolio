import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Mark } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries/en";

type NotFoundProps = {
  content: Dictionary["notFound"];
  /** Address of the home page in the language of the texts. */
  homeHref: string;
};

/** Message for an address that leads nowhere, with the ways back. */
export function NotFound({ content, homeHref }: NotFoundProps) {
  return (
    <div className="relative flex min-h-[62vh] flex-col items-start justify-center gap-5 py-12 sm:gap-6 lg:py-16">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 hidden -translate-y-1/2 rotate-6 font-display text-[clamp(180px,24vw,320px)] leading-none font-bold tracking-[-0.04em] text-blob-a select-none md:block"
      >
        404
      </p>
      <p className="relative text-sm font-bold tracking-[0.14em] text-muted uppercase">
        {content.eyebrow}
      </p>
      <h1 className="relative font-display text-[clamp(44px,7vw,84px)] leading-none font-bold tracking-[-0.03em]">
        {content.title} <Mark>{content.emphasis}</Mark>
      </h1>
      <p className="relative max-w-[520px] text-lg font-medium md:text-xl">
        {content.text}
      </p>
      <div className="relative flex flex-wrap gap-3.5 pt-1">
        <ButtonLink href={homeHref}>
          {content.home}
          <Icon name="arrow-right" />
        </ButtonLink>
        <ButtonLink href={`${homeHref}/projects`} variant="secondary">
          {content.projects}
        </ButtonLink>
      </div>
    </div>
  );
}
