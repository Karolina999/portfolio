import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { getDictionary } from "@/i18n/get-dictionary";
import { AllProjects } from "./all-projects";

const meta = {
  title: "Pages/All projects",
  component: AllProjects,
} satisfies Meta<typeof AllProjects>;

export default meta;

type Story = StoryObj<typeof meta>;

const en = getDictionary("en");
const pl = getDictionary("pl");

const crumbs = ({ menu, nav }: Dictionary, href: string) => (
  <Breadcrumbs
    label={menu.breadcrumbs}
    trail={[{ label: nav.top, href }]}
    current={nav.projects}
  />
);

export const English: Story = {
  args: {
    content: en.allProjects,
    labels: en.projects,
    href: "/en/projects",
    breadcrumbs: crumbs(en, "/en"),
  },
};

export const Polish: Story = {
  args: {
    content: pl.allProjects,
    labels: pl.projects,
    href: "/pl/projects",
    breadcrumbs: crumbs(pl, "/pl"),
  },
};
