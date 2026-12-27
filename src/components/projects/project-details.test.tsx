import { render, screen } from "@testing-library/react";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { projects, type ProjectId } from "./project-data";
import { ProjectDetails } from "./project-details";
import { screens } from "./project-screens";

const { projects: labels, projectDetails } = getDictionary("en");

const renderProject = (id: ProjectId, relatedHref?: string) => {
  const project = projects.find((item) => item.id === id)!;
  render(
    <ProjectDetails
      project={project}
      content={projectDetails}
      labels={labels}
      breadcrumbs={null}
      relatedHref={relatedHref}
    />,
  );
  return project;
};

describe("ProjectDetails", () => {
  it("shows the project with a link to its code", () => {
    const { repository, technologies } = renderProject("portfolio");

    expect(
      screen.getByRole("heading", { level: 1, name: "Portfolio" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: labels.viewOnGithub }),
    ).toHaveAttribute("href", repository);
    technologies.forEach((technology) =>
      expect(screen.getByText(technology)).toBeInTheDocument(),
    );
  });

  it("links the frontend and the backend of the same project", () => {
    renderProject("culinaryPlanner", "/en/projects/culinary-planner-api");

    expect(
      screen.getByRole("link", { name: "See how the backend was built" }),
    ).toHaveAttribute("href", "/en/projects/culinary-planner-api");
  });

  it("shows the database diagram for the API", () => {
    renderProject("culinaryApi");

    expect(screen.getByRole("img", { name: /12 tables/ })).toBeInTheDocument();
  });

  it.each(locales)("has a caption for every picture in %s", (locale) => {
    const { items } = getDictionary(locale).projectDetails;

    projects.forEach(({ id }) =>
      expect(items[id].screens).toHaveLength(Math.max(screens[id].length, 1)),
    );
  });
});
