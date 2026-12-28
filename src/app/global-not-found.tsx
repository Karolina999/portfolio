import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageBackdrop } from "@/components/layout/page-backdrop";
import { NotFound } from "@/components/not-found/not-found";
import { PreferencesInit } from "@/components/preferences/preferences-init";
import { defaultLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { preferencesScript } from "@/lib/apply-preferences";
import { pageLocaleScript } from "@/lib/page-locale";
import { siteName } from "@/lib/site";
import { fontVariables } from "@/styles/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 | ${siteName}`,
};

/**
 * Shown for every address that is not a page. It is built once, without a
 * language in its route, so it holds the texts of every language and a script
 * sets `lang` on <html>; the styles then hide the other languages.
 */
export default function GlobalNotFound() {
  return (
    <html
      lang={defaultLocale}
      data-theme="light"
      className={fontVariables}
      // The scripts below change the attributes before React starts.
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: pageLocaleScript }} />
        <PreferencesInit script={preferencesScript} />
        <div className="relative min-h-screen overflow-x-clip">
          <PageBackdrop />
          {locales.map((locale) => {
            const dictionary = getDictionary(locale);

            return (
              <div
                key={locale}
                lang={locale}
                data-page-locale={locale}
                className="relative mx-auto max-w-[1224px] px-5 sm:px-6 md:px-8"
              >
                <Header locale={locale} dictionary={dictionary} />
                <main id="top">
                  <NotFound
                    content={dictionary.notFound}
                    homeHref={`/${locale}`}
                  />
                </main>
                <Footer locale={locale} labels={dictionary.footer} />
              </div>
            );
          })}
        </div>
      </body>
    </html>
  );
}
