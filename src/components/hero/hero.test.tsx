import { render, screen } from "@testing-library/react";
import { getDictionary } from "@/i18n/get-dictionary";
import { Hero } from "./hero";

describe("Hero", () => {
  it.each([
    ["en", "Hi! I'm Karolina Średniawa frontend developer"],
    ["pl", "Cześć! Jestem Karolina Średniawa frontend developer"],
  ] as const)("introduces Karolina in %s", (locale, heading) => {
    render(<Hero content={getDictionary(locale).hero} />);

    expect(
      screen.getByRole("heading", { level: 1, name: heading }),
    ).toBeInTheDocument();
  });

  it("keeps the full name in one piece in the plain text", () => {
    render(<Hero content={getDictionary("en").hero} />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "Hi! I'm Karolina Średniawa. frontend developer",
    );
  });

  it("links to projects and contact", () => {
    render(<Hero content={getDictionary("en").hero} />);

    expect(
      screen.getByRole("link", { name: "Explore my projects" }),
    ).toHaveAttribute("href", "#projects");
    expect(screen.getByRole("link", { name: "Get in touch" })).toHaveAttribute(
      "href",
      "#contact",
    );
  });
});
