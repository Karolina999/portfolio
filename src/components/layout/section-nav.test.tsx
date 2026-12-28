import { act, render } from "@testing-library/react";
import { getDictionary } from "@/i18n/get-dictionary";
import type { StoredPreferences } from "@/lib/apply-preferences";
import { updatePreferences } from "@/lib/preferences";
import type { SectionId } from "@/lib/sections";
import { SectionNav } from "./section-nav";
import { useActiveSection } from "./use-active-section";

jest.mock("./use-active-section");

const { dataset } = document.documentElement;

beforeAll(() => {
  window.matchMedia = jest.fn().mockReturnValue({ matches: false });
  window.ResizeObserver = jest.fn(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }));
});

function renderAt(section: SectionId, preferences: StoredPreferences = {}) {
  act(() =>
    updatePreferences({
      highContrast: false,
      reduceMotion: false,
      ...preferences,
    }),
  );
  jest.mocked(useActiveSection).mockReturnValue(section);
  return render(
    <SectionNav label="Sections" labels={getDictionary("en").nav} />,
  );
}

describe("SectionNav", () => {
  it("recolors the page only while the toolkit is being read", () => {
    const { unmount } = renderAt("stack");
    expect(dataset.tone).toBe("spotlight");

    unmount();
    expect(dataset.tone).toBeUndefined();

    renderAt("about");
    expect(dataset.tone).toBeUndefined();
  });

  it("prepares the lights after the first section", () => {
    const { unmount } = renderAt("top");
    expect(dataset.lights).toBeUndefined();
    unmount();

    renderAt("about");
    expect(dataset.lights).toBe("ready");
  });

  it.each([{ reduceMotion: true }, { highContrast: true }])(
    "keeps the colors with %p",
    (preferences) => {
      renderAt("stack", preferences);
      expect(dataset.tone).toBeUndefined();
      expect(dataset.lights).toBeUndefined();
    },
  );
});
