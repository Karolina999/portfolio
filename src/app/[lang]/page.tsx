import { notFound } from "next/navigation";
import { Intro } from "@/components/intro/intro";
import { SectionNav } from "@/components/layout/section-nav";
import { SectionHeading } from "@/components/ui/section-heading";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

const placeholderSections = [
  "about",
  "experience",
  "projects",
  "stack",
  "contact",
] as const;

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);

  return (
    <>
      <SectionNav label={dictionary.menu.sections} labels={dictionary.nav} />
      <main id="content">
        <section
          id="top"
          className="flex min-h-[min(100vh-250px,700px)] scroll-mt-40 items-center py-12"
        >
          <Intro content={dictionary.hero} />
        </section>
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
