import { act, fireEvent, render, screen } from "@testing-library/react";
import { getDictionary } from "@/i18n/get-dictionary";
import { cvFiles } from "@/lib/cv";
import { Contact } from "./contact";
import { EMAIL } from "./contact-data";

const writeText = jest.fn();

beforeEach(() => {
  jest.useFakeTimers();
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  render(
    <Contact
      status="Open"
      content={getDictionary("en").contact}
      cv={{ href: cvFiles.en, label: "Download CV (PDF)" }}
    />,
  );
});

afterEach(() => {
  jest.useRealTimers();
  writeText.mockReset();
});

const clickCopy = () =>
  act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "Copy email" }));
  });

describe("Contact", () => {
  it("links to the email, profiles and CV", () => {
    const links = screen
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));

    expect(links).toEqual([
      `mailto:${EMAIL}`,
      `mailto:${EMAIL}`,
      expect.stringContaining("linkedin.com"),
      expect.stringContaining("github.com"),
      cvFiles.en,
    ]);
  });

  it("copies the email and confirms it for a moment", async () => {
    writeText.mockResolvedValue(undefined);

    await clickCopy();
    expect(writeText).toHaveBeenCalledWith(EMAIL);
    expect(screen.getByRole("status")).toHaveTextContent("Copied!");

    act(() => jest.advanceTimersByTime(2000));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("does not confirm when copying is blocked", async () => {
    writeText.mockRejectedValue(new Error("blocked"));

    await clickCopy();

    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });
});
