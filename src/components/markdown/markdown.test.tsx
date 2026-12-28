import { act, fireEvent, render, screen } from "@testing-library/react";
import { projects } from "@/components/projects/project-data";
import { stackGroups } from "@/components/stack/stack-data";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { MarkdownPage } from "./markdown-page";
import { siteMarkdown } from "./site-markdown";

describe("siteMarkdown", () => {
  it.each(locales)("holds the whole content in %s", (locale) => {
    const dictionary = getDictionary(locale);
    const text = siteMarkdown(dictionary);

    expect(text).toMatch(/^# Karolina Średniawa\n\n/);
    expect(text.match(/^## .+/gm)).toHaveLength(7);
    expect(text).not.toContain("undefined");
    [
      dictionary.about.lead,
      ...dictionary.experience.job.duties,
      ...projects.flatMap(({ id, repository }) => {
        const { lead, features, inside } = dictionary.projectDetails.items[id];
        return [repository, lead, ...features, ...inside.map((i) => i.text)];
      }),
      ...stackGroups.flatMap(({ technologies }) => technologies),
    ].forEach((part) => expect(text).toContain(part));
  });
});

describe("MarkdownPage", () => {
  const content = getDictionary("en").markdown;
  const writeText = jest.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    render(
      <MarkdownPage
        content={content}
        text="# Hello"
        file={{ href: "/en/markdown.md", name: "hello.md" }}
        breadcrumbs={null}
      />,
    );
  });

  it("copies the text and confirms it", async () => {
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: content.copy }));
    });

    expect(writeText).toHaveBeenCalledWith("# Hello");
    expect(screen.getByRole("status")).toHaveTextContent(content.copied);
  });

  it("downloads the text as a file", () => {
    const link = screen.getByRole("link", { name: content.download });

    expect(link).toHaveAttribute("href", "/en/markdown.md");
    expect(link).toHaveAttribute("download", "hello.md");
  });
});
