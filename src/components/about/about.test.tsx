import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { getDictionary } from "@/i18n/get-dictionary";
import { About } from "./about";

const { about } = getDictionary("en");

const noteOnTop = () =>
  screen
    .getAllByRole("listitem")
    .find((item) => item.dataset.depth === "0")
    ?.querySelector("h3")?.textContent;

let scrollTitle: (isIntersecting: boolean) => void;
const disconnect = jest.fn();

beforeAll(() => {
  window.IntersectionObserver = jest.fn(
    (callback: IntersectionObserverCallback) => {
      scrollTitle = (isIntersecting) =>
        act(() =>
          callback(
            [{ isIntersecting } as IntersectionObserverEntry],
            {} as IntersectionObserver,
          ),
        );
      return { observe: jest.fn(), disconnect };
    },
  ) as unknown as typeof IntersectionObserver;
});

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

  it("highlights the title once it scrolls into view", () => {
    const title = screen.getByText(about.emphasis);
    scrollTitle(false);
    expect(title).toHaveAttribute("data-drawn", "false");

    scrollTitle(true);
    expect(title).toHaveAttribute("data-drawn", "true");
    expect(disconnect).toHaveBeenCalled();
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
