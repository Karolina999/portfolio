import type { MetadataRoute } from "next";
import { projects } from "@/components/projects/project-data";
import { locales } from "@/i18n/config";
import { languageUrls, siteUrl } from "@/lib/site";

const paths = [
  "",
  "/projects",
  ...projects.map(({ slug }) => `/projects/${slug}`),
  "/markdown",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: { languages: languageUrls(path) },
    })),
  );
}
