import sitemap from "@/app/sitemap";
import { projects } from "@/components/projects/project-data";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata, siteUrl } from "./site";

describe("pageMetadata", () => {
  it("describes a page in its language and points to the other one", () => {
    const metadata = pageMetadata({
      locale: "pl",
      path: "/projects",
      title: "Projekty",
      description: "Opis",
    });

    expect(metadata.title).toBe("Projekty | Karolina Średniawa");
    expect(metadata.alternates).toMatchObject({
      canonical: `${siteUrl}/pl/projects`,
      languages: {
        en: `${siteUrl}/en/projects`,
        pl: `${siteUrl}/pl/projects`,
        "x-default": `${siteUrl}/en/projects`,
      },
    });
    expect(metadata.openGraph).toMatchObject({
      locale: "pl_PL",
      images: { url: `${siteUrl}/pl/share/home.png` },
    });
  });

  it("uses the title of the site on the home page", () => {
    const { title } = getDictionary("en").meta;

    expect(pageMetadata({ locale: "en", description: "Text" }).title).toBe(
      title,
    );
  });
});

describe("sitemap", () => {
  it("lists every page in both languages", () => {
    const urls = sitemap().map(({ url }) => url);

    expect(urls).toHaveLength((3 + projects.length) * 2);
    expect(urls).toContain(`${siteUrl}/en`);
    projects.forEach(({ slug }) =>
      expect(urls).toContain(`${siteUrl}/pl/projects/${slug}`),
    );
  });
});
