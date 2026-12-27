import { fireEvent, render, screen } from "@testing-library/react";
import { getDictionary } from "@/i18n/get-dictionary";
import { Projects } from "./projects";

// Cards behind the front one are hidden from the accessibility tree.
const frontCard = () => screen.getByRole("heading", { level: 3 }).textContent;

const swipe = (from: number, to: number) => {
  const card = screen.getByRole("article");
  fireEvent(
    card,
    new MouseEvent("pointerdown", { bubbles: true, clientX: from }),
  );
  fireEvent(card, new MouseEvent("pointerup", { bubbles: true, clientX: to }));
  fireEvent.click(card);
};

describe("Projects", () => {
  beforeEach(() => {
    render(<Projects content={getDictionary("en").projects} />);
  });

  it("goes through the projects in a loop with the arrows", () => {
    const next = screen.getByRole("button", { name: "Next project" });
    expect(frontCard()).toBe("Culinary Planner");

    fireEvent.click(next);
    expect(frontCard()).toBe("Buddy CI/CD platform");
    fireEvent.click(next);
    expect(frontCard()).toBe("Buddy Docs migration");
    fireEvent.click(next);
    expect(frontCard()).toBe("Culinary Planner");

    fireEvent.click(screen.getByRole("button", { name: "Previous project" }));
    expect(frontCard()).toBe("Buddy Docs migration");
  });

  it("opens a project picked by name", () => {
    const tab = screen.getByRole("button", { name: "Buddy Docs migration" });

    fireEvent.click(tab);

    expect(frontCard()).toBe("Buddy Docs migration");
    expect(tab).toHaveAttribute("aria-pressed", "true");
  });

  it("changes one card per swipe and ignores short moves", () => {
    swipe(200, 180);
    expect(frontCard()).toBe("Culinary Planner");

    swipe(200, 100);
    expect(frontCard()).toBe("Buddy CI/CD platform");

    swipe(100, 200);
    expect(frontCard()).toBe("Culinary Planner");
  });
});
