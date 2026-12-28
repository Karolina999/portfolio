import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const siteName = "Karolina Średniawa";

/** Vercel fills in the address of the published site, own domain included. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = host ? `https://${host}` : "http://localhost:3000";

export const shareImageSize = { width: 1200, height: 630 };

const openGraphLocales: Record<Locale, string> = { en: "en_US", pl: "pl_PL" };

/** Addresses of a page in every language; English is the fallback. */
export function languageUrls(path: string) {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [locale, `${siteUrl}/${locale}${path}`]),
    ),
    "x-default": `${siteUrl}/en${path}`,
  };
}

type Page = {
  locale: Locale;
  /** Address below the language, empty for the home page. */
  path?: string;
  /** Leave out on the home page to use the title of the whole site. */
  title?: string;
  description: string;
  /** Name of the picture shown when somebody shares the page. */
  image?: string;
};

export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  image = "home",
}: Page): Metadata {
  const url = `${siteUrl}/${locale}${path}`;
  const homeTitle = getDictionary(locale).meta.title;

  return {
    title: title ? `${title} | ${siteName}` : homeTitle,
    description,
    alternates: {
      canonical: url,
      languages: languageUrls(path),
      types: { "text/markdown": `${siteUrl}/${locale}/markdown.md` },
    },
    openGraph: {
      type: "website",
      siteName,
      title: title ?? homeTitle,
      description,
      url,
      locale: openGraphLocales[locale],
      alternateLocale: locales
        .filter((other) => other !== locale)
        .map((other) => openGraphLocales[other]),
      images: {
        url: `${siteUrl}/${locale}/share/${image}.png`,
        ...shareImageSize,
        alt: title ?? homeTitle,
      },
    },
    twitter: { card: "summary_large_image" },
  };
}
