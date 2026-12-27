import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { getDictionary } from "@/i18n/get-dictionary";
import { Stack } from "./stack";

const meta = {
  title: "Sections/Stack",
  component: Stack,
} satisfies Meta<typeof Stack>;

export default meta;

type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: { content: getDictionary("en").stack },
};

export const Polish: Story = {
  args: { content: getDictionary("pl").stack },
};
