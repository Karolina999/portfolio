/** Home page sections in reading order; the ids are used as anchors. */
export const sectionIds = [
  "top",
  "about",
  "experience",
  "projects",
  "stack",
  "contact",
] as const;

export type SectionId = (typeof sectionIds)[number];
