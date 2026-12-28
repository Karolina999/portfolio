import { ButtonLink } from "@/components/ui/button";
import { Icon, Sparkle } from "@/components/ui/icon";
import { StatusPill } from "@/components/ui/status-pill";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { HeroPhoto } from "./hero-photo";
import styles from "./hero.module.scss";

type HeroProps = {
  content: Dictionary["hero"];
};

export function Hero({ content }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex scroll-mt-40 flex-col items-start pt-6 pb-9 sm:flex-row sm:items-center sm:gap-5 sm:pt-8 sm:pb-11 md:gap-6 md:pt-10 md:pb-12 lg:min-h-[min(100vh-250px,700px)] lg:gap-10 lg:pt-12 lg:pb-14"
    >
      <div className="relative z-2 flex w-full min-w-0 flex-col items-start gap-[18px] sm:w-auto sm:flex-1 sm:gap-[22px] md:gap-6 lg:gap-7">
        <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-[18px] sm:gap-y-3">
          <StatusPill>{content.status}</StatusPill>
          <p className="inline-flex items-center gap-[7px] font-hand text-[22px] leading-none font-bold sm:text-[23px] md:text-2xl lg:text-[26px]">
            <Icon
              name="pin"
              size={20}
              strokeWidth={2.4}
              className="text-accent"
            />
            {content.location}
          </p>
        </div>
        <h1 className={styles.title}>
          <span className={`${styles.greeting} font-hand text-accent`}>
            {content.greeting}
          </span>{" "}
          <span className={styles.firstName}>
            Karolina
            {/* Announced after the full name instead of in the middle of it. */}
            <span aria-hidden="true" className={styles.sticker}>
              <Sparkle />
              {content.role}
            </span>
          </span>{" "}
          {/*
            Positioned, so it paints after the first name. Forced colors put a
            plate behind each line, and the one above covered the accent of Ś.
          */}
          <span className="relative block">
            Średniawa
            <span aria-hidden="true" className="text-accent">
              .
            </span>
          </span>{" "}
          <span className="sr-only">{content.role}</span>
        </h1>
        <p className="max-w-[560px] text-lg leading-normal font-medium md:text-xl lg:text-[22px]">
          {content.text}
        </p>
        <div className="flex flex-wrap gap-3.5">
          <ButtonLink href="#projects">
            {content.seeWork}
            <Icon name="arrow-right" />
          </ButtonLink>
          <ButtonLink href="#contact" variant="secondary">
            {content.getInTouch}
          </ButtonLink>
        </div>
      </div>
      <HeroPhoto ringText={content.ring} />
    </section>
  );
}
