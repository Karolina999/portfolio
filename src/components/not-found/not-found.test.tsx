import { render, screen } from "@testing-library/react";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { NotFound } from "./not-found";

describe("NotFound", () => {
  it.each(locales)("leads back to the site in %s", (locale) => {
    const { notFound } = getDictionary(locale);
    render(<NotFound content={notFound} homeHref={`/${locale}`} />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: `${notFound.title} ${notFound.emphasis}`,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: notFound.home })).toHaveAttribute(
      "href",
      `/${locale}`,
    );
    expect(
      screen.getByRole("link", { name: notFound.projects }),
    ).toHaveAttribute("href", `/${locale}/projects`);
  });
});
