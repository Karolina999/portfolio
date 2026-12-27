import { notFound } from "next/navigation";
import { About } from "@/components/about/about";
import { Experience } from "@/components/experience/experience";
import { Hero } from "@/components/hero/hero";
import { SectionNav } from "@/components/layout/section-nav";
import { SectionHeading } from "@/components/ui/section-heading";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

const placeholderSections = ["projects", "stack", "contact"] as const;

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
        {/* Headings only; the content of each section comes next. */}
        {placeholderSections.map((id) => (
          <section
            key={id}
            id={id}
            className="min-h-[80vh] scroll-mt-10 py-12 sm:py-16 md:py-20 lg:py-24"
          >
            <SectionHeading
              {...dictionary[id]}
              emphasisStyle={
                id === "stack" || id === "contact" ? "accent" : "mark"
              }
            />
          </section>
        ))}
      </main>
    </>
  );
}
