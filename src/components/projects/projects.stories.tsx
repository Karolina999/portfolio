import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { getDictionary } from "@/i18n/get-dictionary";
import { Projects } from "./projects";

const meta = {
  title: "Sections/Projects",
  component: Projects,
} satisfies Meta<typeof Projects>;

export default meta;

type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: {
    content: getDictionary("en").projects,
    allProjectsHref: "/en/projects",
  },
};

export const Polish: Story = {
  args: {
    content: getDictionary("pl").projects,
    allProjectsHref: "/pl/projects",
  },
};
