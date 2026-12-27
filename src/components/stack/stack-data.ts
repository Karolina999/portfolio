import type { Dictionary } from "@/i18n/dictionaries/en";

type StackGroup = {
  id: keyof Dictionary["stack"]["groups"];
  technologies: string[];
  /** Highlights the technologies used the most. */
  core?: boolean;
};

export const stackGroups: StackGroup[] = [
  { id: "languages", technologies: ["JavaScript", "TypeScript"], core: true },
  { id: "frameworks", technologies: ["React", "Next.js"], core: true },
  {
    id: "styling",
    technologies: ["HTML5", "CSS3", "SCSS", "Tailwind CSS", "Bootstrap"],
  },
  { id: "api", technologies: ["REST API", "WebSocket", "OAuth", "JWT"] },
  { id: "forms", technologies: ["React Hook Form", "Formik", "Yup"] },
  { id: "testing", technologies: ["Jest", "Cypress", "Storybook"] },
  {
    id: "tools",
    technologies: ["Git", "GitHub", "npm", "pnpm", "WebStorm", "Docker"],
  },
  { id: "design", technologies: ["Figma", "ClickUp"] },
  { id: "ai", technologies: ["Claude Code"] },
];
