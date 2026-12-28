import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cvFiles } from "@/lib/cv";
import { AccessibilityMenu } from "./accessibility-menu";
import { LanguageLinks } from "./language-links";
import { MobileMenu } from "./mobile-menu";
import { Signature } from "./signature";
import { ThemeToggle } from "./theme-toggle";
import styles from "./header.module.scss";

type HeaderProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function Header({ locale, dictionary }: HeaderProps) {
  const { nav, menu, accessibility, cv } = dictionary;

  return (
    <header
      className={`${styles.header} flex items-center justify-between gap-3 py-3 sm:pt-5 sm:pb-4 md:pt-6 md:pb-[18px] lg:gap-4 lg:pt-7 lg:pb-5`}
    >
      <Link href={`/${locale}`}>
        <Signature
          className={`${styles.signature} text-[26px] sm:text-3xl md:text-[34px]`}
        />
      </Link>
      <div className="flex items-center gap-2 lg:gap-3">
        <div className="hidden items-center gap-2 sm:flex lg:gap-3">
          <LanguageLinks
            locale={locale}
            label={menu.language}
            className="flex rounded-full border-2 border-ink bg-surface p-[3px] shadow-[3px_3px_0_var(--pink-line)]"
            linkClassName="flex h-10 min-w-11 items-center justify-center rounded-full px-3 text-sm font-bold hover:bg-tint aria-[current=true]:bg-button aria-[current=true]:text-button-ink"
          />
          <ThemeToggle label={menu.darkMode} />
          <AccessibilityMenu labels={accessibility} />
        </div>
        <ButtonLink
          href={cvFiles[locale]}
          download
          size="md"
          className={styles.cv}
          aria-label={cv.download}
        >
          <Icon name="download" className="max-[379px]:hidden" />
          <span className="hidden whitespace-nowrap lg:inline">
            {cv.download}
          </span>
          <span className="lg:hidden">CV</span>
        </ButtonLink>
        <div className="sm:hidden">
          <MobileMenu locale={locale} labels={{ nav, menu, accessibility }} />
        </div>
      </div>
    </header>
  );
}
