import type { Dictionary } from "@/i18n/dictionaries/en";

export type ProjectId = keyof Dictionary["projects"]["items"];

type ProjectData = {
  id: ProjectId;
  technologies: string[];
  repository?: string;
};

/** Facts that are the same in every language; texts live in the dictionaries. */
export const projects: ProjectData[] = [
  {
    id: "culinaryPlanner",
    technologies: ["React", "Next.js", "TypeScript", "PrimeReact"],
    repository: "https://github.com/Karolina999/culinary-front",
  },
  // Placeholders until the next projects are chosen.
  {
    id: "placeholderOne",
    technologies: ["Lorem", "Ipsum", "Dolor"],
  },
  {
    id: "placeholderTwo",
    technologies: ["Lorem", "Ipsum"],
  },
];
