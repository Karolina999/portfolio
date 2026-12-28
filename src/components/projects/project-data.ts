import type { Dictionary } from "@/i18n/dictionaries/en";

export type ProjectId = keyof Dictionary["projects"]["items"];

export type ProjectData = {
  id: ProjectId;
  /** Last part of the address of the project page. */
  slug: string;
  technologies: string[];
  repository: string;
  related?: ProjectId;
};

/** Facts that are the same in every language; texts live in the dictionaries. */
export const projects: ProjectData[] = [
  {
    id: "culinaryPlanner",
    slug: "culinary-planner",
    technologies: ["React", "Next.js", "TypeScript", "PrimeReact"],
    repository: "https://github.com/Karolina999/culinary-front",
    related: "culinaryApi",
  },
  {
    id: "culinaryApi",
    slug: "culinary-planner-api",
    technologies: ["C#", "ASP.NET", "Entity Framework", "SQL Server"],
    repository: "https://github.com/Karolina999/CulinaryRep",
    related: "culinaryPlanner",
  },
  {
    id: "portfolio",
    slug: "portfolio",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Storybook"],
    repository: "https://github.com/Karolina999/portfolio",
  },
];
