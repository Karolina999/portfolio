import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AllProjects } from "@/components/projects/all-projects";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { allProjects } = getDictionary(lang);
  return pageMetadata({
    locale: lang,
    path: "/projects",
    title: allProjects.metaTitle,
    description: allProjects.lead,
  });
}

export default async function ProjectsPage({
  params,
}: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { allProjects, projects, nav, menu } = getDictionary(lang);

  return (
    <main id="content">
      <AllProjects
        content={allProjects}
        labels={projects}
        href={`/${lang}/projects`}
        breadcrumbs={
          <Breadcrumbs
            label={menu.breadcrumbs}
            trail={[{ label: nav.top, href: `/${lang}` }]}
            current={nav.projects}
          />
        }
      />
    </main>
  );
}
