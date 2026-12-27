import { render, screen } from "@testing-library/react";
import { getDictionary } from "@/i18n/get-dictionary";
import { Intro } from "./intro";

describe("Intro", () => {
  it.each([
    ["en", "Hi! I'm Karolina Średniawa"],
    ["pl", "Cześć! Jestem Karolina Średniawa"],
  ] as const)("greets visitors in %s", (locale, heading) => {
    render(<Intro content={getDictionary(locale).hero} />);

    expect(
      screen.getByRole("heading", { level: 1, name: heading }),
    ).toBeInTheDocument();
  });
});
