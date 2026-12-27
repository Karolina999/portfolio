import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { getDictionary } from "@/i18n/get-dictionary";
import { Experience } from "./experience";

const meta = {
  title: "Sections/Experience",
  component: Experience,
} satisfies Meta<typeof Experience>;

export default meta;

type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: { content: getDictionary("en").experience },
};

export const Polish: Story = {
  args: { content: getDictionary("pl").experience },
};
