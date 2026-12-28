import { siteUrl } from "./site";
import { profilePage } from "./structured-data";

describe("profilePage", () => {
  it.each(["en", "pl"] as const)("describes Karolina in %s", (locale) => {
    const page = profilePage(locale);

    expect(page).toMatchObject({
      "@type": "ProfilePage",
      url: `${siteUrl}/${locale}`,
      inLanguage: locale,
      mainEntity: {
        "@type": "Person",
        name: "Karolina Średniawa",
        jobTitle: "Frontend Developer",
      },
    });
    expect(page.mainEntity.knowsAbout).toContain("React");
    expect(page.mainEntity.sameAs).toContain("https://github.com/Karolina999");
  });

  it("leaves out the phone number", () => {
    expect(JSON.stringify(profilePage("pl"))).not.toMatch(/telephone|\+48/);
  });
});
