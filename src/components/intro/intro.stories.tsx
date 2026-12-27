import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { getDictionary } from "@/i18n/get-dictionary";
import { Intro } from "./intro";

const meta = {
  title: "Sections/Intro",
  component: Intro,
} satisfies Meta<typeof Intro>;

export default meta;

type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: { content: getDictionary("en").hero },
};

export const Polish: Story = {
  args: { content: getDictionary("pl").hero },
};
