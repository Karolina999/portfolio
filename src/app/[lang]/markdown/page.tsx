import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkdownPage } from "@/components/markdown/markdown-page";
import {
  markdownFileNames,
  siteMarkdown,
} from "@/components/markdown/site-markdown";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/markdown">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { title, lead } = getDictionary(lang).markdown;
  return pageMetadata({
    locale: lang,
    path: "/markdown",
    title,
    description: lead,
  });
}

export default async function Page({ params }: PageProps<"/[lang]/markdown">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dictionary = getDictionary(lang);
  const { markdown, menu, nav } = dictionary;

  return (
    <main id="content">
      <MarkdownPage
        content={markdown}
        text={siteMarkdown(dictionary)}
        file={{ href: `/${lang}/markdown.md`, name: markdownFileNames[lang] }}
        breadcrumbs={
          <Breadcrumbs
            label={menu.breadcrumbs}
            trail={[{ label: nav.top, href: `/${lang}` }]}
            current="Markdown"
          />
        }
      />
    </main>
  );
}
