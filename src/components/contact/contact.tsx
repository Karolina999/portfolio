import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { StatusPill } from "@/components/ui/status-pill";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { EMAIL, profiles } from "./contact-data";
import { CopyEmail } from "./copy-email";
import styles from "./contact.module.scss";

type ContactProps = {
  status: string;
  content: Dictionary["contact"];
  cv: { href: string; label: string };
};

function Decoration() {
  return (
    <div aria-hidden="true" className={styles.decoration}>
      <div className="absolute -top-[120px] -left-[90px] h-[300px] w-80 rounded-[54%_46%_44%_56%/48%_53%_47%_52%] bg-blob-a" />
      <div className="absolute -right-[110px] -bottom-[150px] h-[340px] w-[380px] rounded-[46%_54%_58%_42%/52%_44%_56%_48%] bg-blob-b" />
      <svg
        viewBox="0 0 400 400"
        fill="none"
        strokeWidth="2.5"
        className="absolute -bottom-[190px] left-[30%] size-[340px] rotate-40 stroke-(--stroke-b)"
      >
        <path
          vectorEffect="non-scaling-stroke"
          d="M200 40c60-10 120 20 140 70 20 50-10 80 0 130 10 50-30 110-90 120-60 10-90-30-140-40-50-10-90-60-80-120 10-60 60-60 90-100 30-40 40-55 80-60z"
        />
      </svg>
      <span className={styles.square} />
      <span className={styles.circle} />
    </div>
  );
}

export function Contact({ status, content, cv }: ContactProps) {
  return (
    <section
      id="contact"
      className="scroll-mt-10 pt-12 pb-9 sm:pt-16 sm:pb-12 md:pt-20 md:pb-[60px] lg:pt-24 lg:pb-[72px]"
    >
      <div className={styles.card}>
        <Decoration />
        <div className="relative flex flex-col items-start gap-[22px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <StatusPill>{status}</StatusPill>
            <p className="-rotate-3 font-hand text-[26px] leading-none font-bold text-accent sm:text-[28px] md:text-3xl lg:text-[34px]">
              {content.sayHi}
            </p>
          </div>
          <h2 className={styles.title}>
            {content.title}{" "}
            <span className="text-accent">{content.emphasis}</span>
          </h2>
          <p className="max-w-[380px] leading-normal text-pretty">
            {content.workMode}
          </p>
          <ButtonLink
            href={`mailto:${EMAIL}`}
            className="mt-2 self-stretch sm:self-start"
          >
            <Icon name="mail" />
            {content.write}
          </ButtonLink>
        </div>
        <ul className="relative border-b-[1.5px] border-ink">
          <li className={styles.row}>
            <span className={styles.label}>{content.email}</span>
            <a
              href={`mailto:${EMAIL}`}
              className={`${styles.value} text-base sm:text-lg lg:text-xl`}
            >
              {EMAIL}
            </a>
            <CopyEmail label={content.copy} copiedLabel={content.copied} />
          </li>
          {profiles.map(({ name, handle, href }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener"
                className={styles.row}
              >
                <span className={styles.label}>{name}</span>{" "}
                <span className={`${styles.value} text-lg lg:text-xl`}>
                  {handle}
                </span>
                <Icon
                  name="arrow-up-right"
                  size={20}
                  className={styles.arrow}
                />
              </a>
            </li>
          ))}
          <li>
            <a href={cv.href} download className={styles.row}>
              <span className={styles.label}>CV</span>{" "}
              <span className={`${styles.value} text-lg lg:text-xl`}>
                {cv.label}
              </span>
              <Icon name="download" size={20} className={styles.downArrow} />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
