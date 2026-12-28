import { notFound } from "next/navigation";
import { JOB_TITLE } from "@/components/experience/experience-data";
import { projects } from "@/components/projects/project-data";
import { shareImage } from "@/components/share/share-image";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteName } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const images = ["home", ...projects.map(({ slug }) => slug)];
  return locales.flatMap((lang) =>
    images.map((image) => ({ lang, image: `${image}.png` })),
  );
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[lang]/share/[image]">,
) {
  const { lang, image } = await params;
  if (!isLocale(lang)) notFound();
  const { hero, projects: texts } = getDictionary(lang);

  if (image === "home.png") {
    return shareImage({
      greeting: hero.greeting,
      title: siteName,
      caption: `${JOB_TITLE} · ${hero.location}`,
      tags: ["React", "TypeScript", "Next.js"],
    });
  }

  const project = projects.find(({ slug }) => image === `${slug}.png`);
  if (!project) notFound();
  const { title, kind } = texts.items[project.id];
  return shareImage({
    greeting: siteName,
    title,
    caption: kind,
    tags: project.technologies,
  });
}
