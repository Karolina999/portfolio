import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { cx } from "@/lib/cx";
import { Button, IconButton } from "./button";
import { Icon, iconNames, Sparkle } from "./icon";
import { SectionHeading } from "./section-heading";
import { StatusPill } from "./status-pill";
import { Tag, Tile } from "./tag";

const swatches = [
  ["bg", "bg-bg"],
  ["surface", "bg-surface"],
  ["ink", "bg-ink"],
  ["muted", "bg-muted"],
  ["accent", "bg-accent"],
  ["tint", "bg-tint"],
  ["pink", "bg-pink"],
  ["pink-line", "bg-pink-line"],
  ["blob-a", "bg-blob-a"],
  ["blob-b", "bg-blob-b"],
  ["paper", "bg-paper"],
  ["strip", "bg-strip"],
  ["note-1", "bg-note-1"],
  ["note-2", "bg-note-2"],
  ["note-3", "bg-note-3"],
  ["note-4", "bg-note-4"],
] as const;

type OverviewProps = {
  theme: "light" | "dark";
  tone?: "spotlight";
};

function Overview({ theme, tone }: OverviewProps) {
  return (
    <div
      data-theme={theme}
      data-tone={tone}
      className={cx(
        "flex flex-col gap-8 bg-bg p-8 text-ink",
        tone && "bg-[image:var(--spotlight)]",
      )}
    >
      <div className="flex flex-wrap items-center gap-5">
        <StatusPill>Open to work</StatusPill>
        <span className="-rotate-2 font-hand text-3xl font-bold text-accent">
          Cześć! Zażółć gęślą jaźń
        </span>
      </div>
      <SectionHeading
        eyebrow="Selected projects"
        title="Things I've"
        emphasis="built."
      />
      <p className="max-w-[560px] text-muted">
        I care about code quality, readability and maintainability.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Button>
          See my work
          <Icon name="arrow-right" />
        </Button>
        <Button variant="secondary">Get in touch</Button>
        <Button size="md">Download CV</Button>
        <Button size="md" variant="secondary">
          See all projects
          <Icon name="arrow-right" />
        </Button>
        <IconButton icon="arrow-left" aria-label="Previous project" />
        <IconButton icon="moon" aria-label="Dark mode" />
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <Tile coreLabel="core technology">React</Tile>
        <Tile coreLabel="core technology">TypeScript</Tile>
        <Tile>Tailwind CSS</Tile>
        <Tile>Storybook</Tile>
        <Tag>Next.js</Tag>
        <Tag>Jest</Tag>
      </div>
      <div className="flex flex-wrap gap-4">
        {iconNames.map((name) => (
          <Icon key={name} name={name} size={22} />
        ))}
        <Sparkle size={22} className="text-pink-line" />
      </div>
      <ul className="grid grid-cols-4 gap-3 text-sm sm:grid-cols-8">
        {swatches.map(([name, className]) => (
          <li key={name} className="flex flex-col gap-1">
            <span
              className={`h-12 rounded-xl border-[1.5px] border-ink ${className}`}
            />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

const meta = {
  title: "Design system/Overview",
  component: Overview,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Overview>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = { args: { theme: "light" } };

export const Dark: Story = { args: { theme: "dark" } };

export const SpotlightLight: Story = {
  args: { theme: "light", tone: "spotlight" },
};

export const SpotlightDark: Story = {
  args: { theme: "dark", tone: "spotlight" },
};

export const AllThemes: Story = {
  args: { theme: "light" },
  render: () => (
    <div className="grid xl:grid-cols-2">
      <Overview theme="light" />
      <Overview theme="dark" />
      <Overview theme="light" tone="spotlight" />
      <Overview theme="dark" tone="spotlight" />
    </div>
  ),
};
