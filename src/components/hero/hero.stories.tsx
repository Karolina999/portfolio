import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { getDictionary } from "@/i18n/get-dictionary";
import { Hero } from "./hero";

const meta = {
  title: "Sections/Hero",
  component: Hero,
} satisfies Meta<typeof Hero>;

export default meta;

type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: { content: getDictionary("en").hero },
};

export const Polish: Story = {
  args: { content: getDictionary("pl").hero },
};
