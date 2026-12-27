import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { getDictionary } from "@/i18n/get-dictionary";
import { About } from "./about";

const meta = {
  title: "Sections/About",
  component: About,
} satisfies Meta<typeof About>;

export default meta;

type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: { content: getDictionary("en").about },
};

export const Polish: Story = {
  args: { content: getDictionary("pl").about },
};
