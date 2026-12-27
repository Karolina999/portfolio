import { act, render, screen, within } from "@testing-library/react";
import { getDictionary } from "@/i18n/get-dictionary";
import { Experience } from "./experience";

const observers = new Map<Element, IntersectionObserverCallback>();

beforeAll(() => {
  // jsdom has no layout, so the test decides what is in view.
  window.IntersectionObserver = class {
    constructor(private callback: IntersectionObserverCallback) {}
    observe(element: Element) {
      observers.set(element, this.callback);
    }
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
});

const setInView = (element: Element, isIntersecting: boolean) =>
  act(() =>
    observers.get(element)?.(
      [{ isIntersecting } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    ),
  );

describe("Experience", () => {
  it("lists the job and education from newest to oldest", () => {
    render(<Experience content={getDictionary("en").experience} />);

    const titles = screen
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);

    expect(titles).toEqual([
      "Frontend Developer",
      "Bachelor of Engineering in Computer Science",
      "Digital Graphic Processes Technician",
    ]);
    expect(screen.getByRole("img", { name: "5.0" })).toBeInTheDocument();
  });

  it("highlights the entry in the middle of the screen", () => {
    render(<Experience content={getDictionary("en").experience} />);
    const stop = within(screen.getAllByRole("list")[0]).getAllByRole(
      "listitem",
    )[0];

    setInView(stop, true);
    expect(stop).toHaveClass("active");

    setInView(stop, false);
    expect(stop).not.toHaveClass("active");
  });
});
