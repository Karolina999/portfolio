import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { About } from "@/components/about/about";
import { Contact } from "@/components/contact/contact";
import { Experience } from "@/components/experience/experience";
import { Hero } from "@/components/hero/hero";
import { SectionNav } from "@/components/layout/section-nav";
import { Projects } from "@/components/projects/projects";
import { Stack } from "@/components/stack/stack";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { cvFiles } from "@/lib/cv";
import { pageMetadata } from "@/lib/site";
import { profilePage } from "@/lib/structured-data";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { description } = getDictionary(lang).meta;
  return pageMetadata({ locale: lang, description });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage(lang)) }}
      />
      <SectionNav label={dictionary.menu.sections} labels={dictionary.nav} />
      <main id="content">
        <Hero content={dictionary.hero} />
        <About content={dictionary.about} />
        <Experience content={dictionary.experience} />
        <Projects
          content={dictionary.projects}
          allProjectsHref={`/${lang}/projects`}
        />
        <Stack content={dictionary.stack} />
        <Contact
          status={dictionary.hero.status}
          content={dictionary.contact}
          cv={{ href: cvFiles[lang], label: dictionary.cv.downloadPdf }}
        />
      </main>
    </>
  );
}
