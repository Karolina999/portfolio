import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { getDictionary } from "@/i18n/get-dictionary";
import { About } from "./about";

const { about } = getDictionary("en");

const noteOnTop = () =>
  screen
    .getAllByRole("listitem")
    .find((item) => item.dataset.depth === "0")
    ?.querySelector("h3")?.textContent;

describe("About", () => {
  beforeEach(() => {
    render(<About content={about} />);
  });

  it("describes every photo", () => {
    for (const { alt, caption } of Object.values(about.photos)) {
      expect(screen.getByRole("img", { name: alt })).toBeInTheDocument();
      expect(screen.getByText(caption)).toBeInTheDocument();
    }
  });

  it("flips through the notes in both directions", async () => {
    expect(noteOnTop()).toBe("Independent & accountable");

    await userEvent.click(screen.getByRole("button", { name: "Next note" }));
    expect(noteOnTop()).toBe("Quality-focused");

    const previous = screen.getByRole("button", { name: "Previous note" });
    await userEvent.click(previous);
    await userEvent.click(previous);
    expect(noteOnTop()).toBe("Open to new tech");
  });
});
