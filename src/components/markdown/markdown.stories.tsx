import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { MarkdownPage } from "./markdown-page";
import { markdownFileNames, siteMarkdown } from "./site-markdown";

const meta = {
  title: "Pages/Markdown",
  component: MarkdownPage,
} satisfies Meta<typeof MarkdownPage>;

export default meta;

type Story = StoryObj<typeof meta>;

const story = (locale: Locale): Story => {
  const dictionary = getDictionary(locale);
  const { markdown, menu, nav } = dictionary;

  return {
    args: {
      content: markdown,
      text: siteMarkdown(dictionary),
      file: {
        href: `/${locale}/markdown.md`,
        name: markdownFileNames[locale],
      },
      breadcrumbs: (
        <Breadcrumbs
          label={menu.breadcrumbs}
          trail={[{ label: nav.top, href: `/${locale}` }]}
          current="Markdown"
        />
      ),
    },
  };
};

export const English = story("en");

export const Polish = story("pl");
