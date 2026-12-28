import { RichText } from "@/components/ui/rich-text";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Highlighter } from "./highlighter";
import { Marquee } from "./marquee";
import { Notes } from "./notes";
import { PhotoPile } from "./photo-pile";
import { Stats } from "./stats";
import styles from "./about.module.scss";

type AboutProps = {
  content: Dictionary["about"];
};

export function About({ content }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="flex scroll-mt-18 flex-col gap-5 pt-4 pb-12 sm:pb-16 md:pb-20 lg:pb-24"
    >
      <Marquee words={content.strip} />
      <div className="relative mt-3">
        <div aria-hidden="true" className={styles.backSheet} />
        <div className={styles.paper}>
          <div aria-hidden="true" className={styles.holes}>
            <span />
            <span />
            <span />
          </div>
          <div aria-hidden="true" className={styles.margin} />

          {/* On phones the text column dissolves, so the photos can sit
              between the title and the paragraphs. */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7 md:gap-8 lg:gap-10 xl:items-stretch xl:gap-12">
            <div className="contents min-w-0 flex-col gap-[22px] sm:flex sm:flex-1 xl:flex-[3_1_420px]">
              <h2
                id="about-title"
                className="order-1 font-display text-[28px] leading-[1.12] font-semibold tracking-[-0.02em] sm:text-[34px] md:text-[40px] lg:text-[46px]"
              >
                {content.title} <Highlighter>{content.emphasis}</Highlighter>
              </h2>
              <p className="order-4 text-lg lg:text-[19px]">
                <RichText text={content.lead} />
              </p>
              <p className="order-4 text-muted">{content.text}</p>
              <Stats labels={content.stats} className="order-4 xl:hidden" />
            </div>
            <PhotoPile photos={content.photos} />
          </div>

          <div className="flex items-center gap-12">
            <Stats
              labels={content.stats}
              className="hidden xl:flex xl:flex-none xl:flex-col"
            />
            <div className="relative flex min-w-0 flex-1 rotate-[0.5deg] flex-wrap items-center gap-x-10 gap-y-3 rounded-sm bg-strip px-[22px] py-[26px] text-strip-ink shadow-[0_16px_24px_-14px_rgb(26_26_31/0.3)] sm:px-[34px] sm:py-7 xl:gap-x-8 xl:gap-y-2.5">
              <div
                aria-hidden="true"
                className="absolute -top-3.5 left-10 h-7 w-[104px] -rotate-3 bg-tape-a"
              />
              <h3 className="flex-[1_1_260px] font-hand text-[21px] leading-[1.05] font-bold tracking-[0.04em] uppercase [-webkit-text-stroke:0.4px] lg:text-[22px]">
                {content.design.title}
              </h3>
              <p className="flex-[2_1_380px] text-base font-medium text-note-muted">
                {content.design.text}
              </p>
            </div>
          </div>

          <Notes
            notes={content.notes}
            previousLabel={content.previousNote}
            nextLabel={content.nextNote}
          />
        </div>
      </div>
    </section>
  );
}
