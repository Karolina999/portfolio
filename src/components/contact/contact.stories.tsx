import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { getDictionary } from "@/i18n/get-dictionary";
import { Contact } from "./contact";

const meta = {
  title: "Sections/Contact",
  component: Contact,
} satisfies Meta<typeof Contact>;

export default meta;

type Story = StoryObj<typeof meta>;

export const English: Story = {
  args: {
    status: getDictionary("en").hero.status,
    content: getDictionary("en").contact,
  },
};

export const Polish: Story = {
  args: {
    status: getDictionary("pl").hero.status,
    content: getDictionary("pl").contact,
  },
};
