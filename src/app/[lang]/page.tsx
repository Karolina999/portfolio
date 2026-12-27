import { notFound } from "next/navigation";
import { About } from "@/components/about/about";
import { Experience } from "@/components/experience/experience";
import { Hero } from "@/components/hero/hero";
import { SectionNav } from "@/components/layout/section-nav";
import { Projects } from "@/components/projects/projects";
import { Stack } from "@/components/stack/stack";
import { SectionHeading } from "@/components/ui/section-heading";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);

  return (
    <>
      <SectionNav label={dictionary.menu.sections} labels={dictionary.nav} />
      <main id="content">
        <Hero content={dictionary.hero} />
        <About content={dictionary.about} />
        <Experience content={dictionary.experience} />
        <Projects content={dictionary.projects} />
        <Stack content={dictionary.stack} />
        {/* Heading only; the content comes next. */}
        <section
          id="contact"
          className="min-h-[80vh] scroll-mt-10 py-12 sm:py-16 md:py-20 lg:py-24"
        >
          <SectionHeading {...dictionary.contact} emphasisStyle="accent" />
        </section>
      </main>
    </>
  );
}
