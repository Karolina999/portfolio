import type { Dictionary } from "@/i18n/dictionaries/en";

type IntroProps = {
  content: Dictionary["hero"];
};

export function Intro({ content }: IntroProps) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-4xl font-bold sm:text-6xl">
        <span className="block text-2xl text-acc">{content.greeting}</span>{" "}
        Karolina Średniawa
      </h1>
      <p className="font-bold">{content.role}</p>
      <p className="max-w-[560px] text-lg">{content.text}</p>
    </div>
  );
}
