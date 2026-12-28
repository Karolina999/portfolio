import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { PageBackdrop } from "@/components/layout/page-backdrop";
import { PointerParallax } from "@/components/layout/pointer-parallax";
import { PreferencesInit } from "@/components/preferences/preferences-init";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { preferencesScript } from "@/lib/apply-preferences";
import { fontVariables } from "@/styles/fonts";
import "../globals.css";

const siteName = "Karolina Średniawa";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { title, description } = getDictionary(lang).meta;
  return {
    title: { default: title, template: `%s | ${siteName}` },
    description,
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);

  return (
    <html
      lang={lang}
      data-theme="light"
      className={fontVariables}
      // The script below changes the data attributes before React starts.
      suppressHydrationWarning
    >
      {/* Browser extensions often add their own attributes to the body. */}
      <body suppressHydrationWarning>
        <PreferencesInit script={preferencesScript} />
        <a
          href="#content"
          className="sr-only z-50 rounded-full bg-button px-5 py-3 font-bold text-button-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {dictionary.skipToContent}
        </a>
        <PointerParallax />
        <div className="relative min-h-screen overflow-x-clip">
          <PageBackdrop />
          <div className="relative mx-auto max-w-[1224px] px-5 sm:px-6 md:px-8">
            <Header locale={lang} dictionary={dictionary} />
            {children}
            <Footer locale={lang} labels={dictionary.footer} />
          </div>
        </div>
      </body>
    </html>
  );
}
