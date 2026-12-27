import { render, screen, within } from "@testing-library/react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getDictionary } from "@/i18n/get-dictionary";
import { AllProjects } from "./all-projects";

const { allProjects, projects, nav, menu } = getDictionary("en");

describe("AllProjects", () => {
  beforeEach(() => {
    render(
      <AllProjects
        content={allProjects}
        labels={projects}
        breadcrumbs={
          <Breadcrumbs
            label={menu.breadcrumbs}
            home={{ label: nav.top, href: "/en" }}
            current={nav.projects}
          />
        }
      />,
    );
  });

  it("shows every project at once", () => {
    const cards = screen.getAllByRole("article");

    expect(
      cards.map((card) => within(card).getByRole("heading").textContent),
    ).toEqual(Object.values(projects.items).map(({ title }) => title));
  });

  it("shows the way back to the home page", () => {
    const path = screen.getByRole("navigation", { name: menu.breadcrumbs });

    expect(within(path).getByRole("link", { name: nav.top })).toHaveAttribute(
      "href",
      "/en",
    );
    expect(within(path).getByText(nav.projects)).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("links to the repository and the GitHub profile", () => {
    const href = (name: string) =>
      screen.getByRole("link", { name }).getAttribute("href");

    expect(href(projects.viewOnGithub)).toBe(
      "https://github.com/Karolina999/culinary-front",
    );
    expect(href(allProjects.more.open)).toBe("https://github.com/Karolina999");
  });
});
