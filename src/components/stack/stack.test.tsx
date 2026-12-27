import { render, screen, within } from "@testing-library/react";
import { getDictionary } from "@/i18n/get-dictionary";
import { Stack } from "./stack";

describe("Stack", () => {
  it.each(["en", "pl"] as const)("names every group in %s", (locale) => {
    const { groups, heading } = getDictionary(locale).stack;
    render(<Stack content={getDictionary(locale).stack} />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: `${heading.title} ${heading.emphasis}`,
      }),
    ).toBeInTheDocument();
    expect(
      screen
        .getAllByRole("heading", { level: 3 })
        .map((group) => group.lastChild?.textContent),
    ).toEqual(Object.values(groups));
  });

  it("lists technologies under their group", () => {
    render(<Stack content={getDictionary("en").stack} />);
    const languages = screen.getAllByRole("list")[0];

    expect(
      within(languages)
        .getAllByRole("listitem")
        .map((technology) => technology.textContent),
    ).toEqual(["JavaScript", "TypeScript"]);
  });
});
