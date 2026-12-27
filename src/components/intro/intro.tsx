import type { Dictionary } from "@/i18n/dictionaries/en";

type IntroProps = {
  content: Dictionary["hero"];
};

export function Intro({ content }: IntroProps) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
        <span className="block font-hand text-3xl text-accent">
          {content.greeting}
        </span>{" "}
        Karolina Średniawa
      </h1>
      <p className="font-bold">{content.role}</p>
      <p className="max-w-[560px] text-lg">{content.text}</p>
    </div>
  );
}
