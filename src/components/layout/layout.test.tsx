import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n/get-dictionary";
import { syncPreferences } from "@/lib/preferences";
import { Header } from "./header";

jest.mock("next/navigation", () => ({ usePathname: jest.fn() }));

const { dataset } = document.documentElement;

beforeAll(() => {
  window.matchMedia = jest.fn().mockReturnValue({ matches: false });
  // jsdom has no modal dialogs.
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
});

beforeEach(() => {
  jest.mocked(usePathname).mockReturnValue("/en/projects");
  syncPreferences();
  render(<Header locale="en" dictionary={getDictionary("en")} />);
});

/** Controls from the desktop header; the mobile menu repeats some of them. */
const first = (role: string, name: string) =>
  screen.getAllByRole(role, { name })[0];

describe("Header", () => {
  it("links to the same page in the other language", () => {
    expect(first("link", "PL, Polski")).toHaveAttribute("href", "/pl/projects");
    expect(first("link", "EN, English")).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  it("downloads the CV in the language of the page", () => {
    const link = screen.getByRole("link", { name: "Download CV" });

    expect(link).toHaveAttribute("href", "/cv/Karolina_Sredniawa_CV_EN.pdf");
    expect(link).toHaveAttribute("download");
  });

  it("switches the theme and remembers it", async () => {
    await userEvent.click(first("switch", "Dark mode"));

    expect(dataset.theme).toBe("dark");
    expect(first("switch", "Dark mode")).toBeChecked();
    expect(localStorage.getItem("portfolio-preferences")).toBe(
      '{"theme":"dark"}',
    );
  });

  it("changes accessibility options and resets them without the theme", async () => {
    await userEvent.click(
      screen.getByRole("button", { name: "Accessibility options" }),
    );
    const panel = screen.getByRole("group", { name: "Accessibility" });
    await userEvent.click(
      within(panel).getByRole("switch", { name: "High contrast" }),
    );
    await userEvent.click(within(panel).getByRole("button", { name: "125%" }));

    expect(dataset.contrast).toBe("high");
    expect(dataset.text).toBe("125");

    await userEvent.click(within(panel).getByRole("button", { name: "Reset" }));

    expect(dataset.contrast).toBe("normal");
    expect(dataset.text).toBe("100");
    expect(dataset.theme).toBe("dark");
  });

  it("closes the accessibility panel with Escape and returns focus", async () => {
    const button = screen.getByRole("button", {
      name: "Accessibility options",
    });
    await userEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");

    await userEvent.keyboard("{Escape}");

    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveFocus();
  });

  it("resets accessibility options from the mobile menu", async () => {
    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    const menu = screen.getByRole("dialog", { name: "Menu" });
    const options = within(menu).getByRole("group", { name: "Accessibility" });

    await userEvent.click(
      within(options).getByRole("switch", { name: "High contrast" }),
    );
    expect(dataset.contrast).toBe("high");

    await userEvent.click(
      within(options).getByRole("button", { name: "Reset" }),
    );
    expect(dataset.contrast).toBe("normal");
  });

  it("closes the mobile menu after choosing a section", async () => {
    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    const menu = screen.getByRole("dialog", { name: "Menu" });
    const link = within(menu).getByRole("link", { name: "About" });
    expect(link).toHaveAttribute("href", "/en#about");
    link.addEventListener("click", (event) => event.preventDefault());

    await userEvent.click(link);

    expect(menu).not.toHaveAttribute("open");
  });
});
