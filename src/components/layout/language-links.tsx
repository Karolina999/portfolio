"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

const languageNames: Record<Locale, string> = {
  en: "English",
  pl: "Polski",
};

type LanguageLinksProps = {
  locale: Locale;
  label: string;
  className?: string;
  linkClassName: string;
};

/** Links to the current page in every language. */
export function LanguageLinks({
  locale,
  label,
  className,
  linkClassName,
}: LanguageLinksProps) {
  const rest = usePathname().split("/").slice(2);

  return (
    <div role="group" aria-label={label} className={className}>
      {locales.map((item) => (
        <Link
          key={item}
          href={["", item, ...rest].join("/")}
          hrefLang={item}
          lang={item}
          // Starts with the visible text, so voice control can use it.
          aria-label={`${item.toUpperCase()}, ${languageNames[item]}`}
          aria-current={item === locale ? "true" : undefined}
          scroll={false}
          className={linkClassName}
        >
          {item.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
