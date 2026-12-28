import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { projects, type ProjectId } from "./project-data";
import { ProjectDetails } from "./project-details";

const meta = {
  title: "Pages/Project",
  component: ProjectDetails,
} satisfies Meta<typeof ProjectDetails>;

export default meta;

type Story = StoryObj<typeof meta>;

function story(id: ProjectId, locale: Locale): Story {
  const { projects: labels, projectDetails, nav, menu } = getDictionary(locale);
  const project = projects.find((item) => item.id === id)!;

  return {
    args: {
      project,
      content: projectDetails,
      labels,
      relatedHref: project.related && `/${locale}/projects`,
      breadcrumbs: (
        <Breadcrumbs
          label={menu.breadcrumbs}
          trail={[
            { label: nav.top, href: `/${locale}` },
            { label: nav.projects, href: `/${locale}/projects` },
          ]}
          current={labels.items[id].title}
        />
      ),
    },
  };
}

export const Frontend: Story = story("culinaryPlanner", "en");
export const Backend: Story = story("culinaryApi", "en");
export const Portfolio: Story = story("portfolio", "en");
export const Polish: Story = story("culinaryPlanner", "pl");
