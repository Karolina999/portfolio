import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/components/projects/project-data";
import { ProjectDetails } from "@/components/projects/project-details";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getPage(params: PageProps<"/[lang]/projects/[slug]">["params"]) {
  const { lang, slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!isLocale(lang) || !project) notFound();
  return { lang, project, dictionary: getDictionary(lang) };
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, project, dictionary } = await getPage(params);
  return pageMetadata({
    locale: lang,
    path: `/projects/${project.slug}`,
    title: dictionary.projects.items[project.id].title,
    description: dictionary.projectDetails.items[project.id].lead,
    image: project.slug,
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, project, dictionary } = await getPage(params);
  const { projects: labels, projectDetails, nav, menu } = dictionary;
  const allProjectsHref = `/${lang}/projects`;
  const related = projects.find(({ id }) => id === project.related);

  return (
    <main id="content">
      <ProjectDetails
        project={project}
        content={projectDetails}
        labels={labels}
        relatedHref={related && `${allProjectsHref}/${related.slug}`}
        breadcrumbs={
          <Breadcrumbs
            label={menu.breadcrumbs}
            trail={[
              { label: nav.top, href: `/${lang}` },
              { label: nav.projects, href: allProjectsHref },
            ]}
            current={labels.items[project.id].title}
          />
        }
      />
    </main>
  );
}
