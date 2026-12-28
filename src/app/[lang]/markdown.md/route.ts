import { notFound } from "next/navigation";
import { siteMarkdown } from "@/components/markdown/site-markdown";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** The same text as on the Markdown page, as a file built in advance. */
export async function GET(
  _request: Request,
  { params }: RouteContext<"/[lang]/markdown.md">,
) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return new Response(siteMarkdown(getDictionary(lang)), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
