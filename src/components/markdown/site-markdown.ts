import { EMAIL, profiles } from "@/components/contact/contact-data";
import { dates, JOB_TITLE } from "@/components/experience/experience-data";
import { projects, type ProjectData } from "@/components/projects/project-data";
import { stackGroups } from "@/components/stack/stack-data";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export const markdownFileNames: Record<Locale, string> = {
  en: "karolina-sredniawa.md",
  pl: "karolina-sredniawa-pl.md",
};

const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1);
const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

/** Everything from the page of a project, below a heading with its title. */
function projectBlocks(
  { id, technologies, repository }: ProjectData,
  { projects: { items }, projectDetails }: Dictionary,
) {
  const { title, kind } = items[id];
  const { lead, demoNote, features, inside } = projectDetails.items[id];

  return [
    `### ${title}`,
    [`${kind}. ${lead}`, demoNote].filter(Boolean).join(" "),
    `#### ${projectDetails.features}`,
    list(features),
    `#### ${projectDetails.inside}`,
    list(inside.map((item) => `**${item.title}.** ${item.text}`)),
    `#### ${projectDetails.technologies}`,
    technologies.join(", "),
    `GitHub: ${repository}`,
  ];
}

/** The content of the site as Markdown, from the same texts and data. */
export function siteMarkdown(dictionary: Dictionary) {
  const { hero, nav, about, experience, stack, contact, markdown } = dictionary;
  const { job, university, school } = experience;

  const blocks = [
    "# Karolina Średniawa",
    `**${JOB_TITLE}** · ${hero.location} · ${hero.status}`,
    `${hero.text} ${contact.workMode}`,

    `## ${nav.about}`,
    about.lead,
    `${about.text} ${about.design.text}`,

    `## ${nav.experience}`,
    `### ${JOB_TITLE} (${dates.job})`,
    `${job.place}. ${capitalize(job.note)}.`,
    job.lead,
    list(job.duties),

    `## ${markdown.education}`,
    `### ${university.title} (${dates.university})`,
    `${university.text} ${capitalize(university.gradeLabel)}: ${university.grade}. ${university.thesis}.`,
    university.note,
    `### ${school.title} (${dates.school})`,
    school.text,

    `## ${nav.projects}`,
    ...projects.flatMap((project) => projectBlocks(project, dictionary)),

    `## ${nav.stack}`,
    list(
      stackGroups.map(
        ({ id, technologies }) =>
          `**${stack.groups[id]}:** ${technologies.join(", ")}`,
      ),
    ),
    stack.aiNote,

    `## ${markdown.languages}`,
    markdown.languageLevels,

    `## ${nav.contact}`,
    list([
      `${contact.email}: ${EMAIL}`,
      ...profiles.map(({ name, href }) => `${name}: ${href}`),
    ]),
  ];

  return `${blocks.join("\n\n")}\n`;
}
