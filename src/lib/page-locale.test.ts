import { applyPageLocale } from "./page-locale";

const locales = ["en", "pl"];

const visit = (path: string, languages: string[]) => {
  window.history.pushState({}, "", path);
  jest.spyOn(navigator, "languages", "get").mockReturnValue(languages);
  applyPageLocale(locales, "en");
  return document.documentElement.lang;
};

describe("applyPageLocale", () => {
  afterEach(() => jest.restoreAllMocks());

  it("takes the language from the address", () => {
    expect(visit("/pl/unknown", ["en-GB"])).toBe("pl");
    expect(visit("/en/unknown", ["pl-PL"])).toBe("en");
  });

  it("asks the browser when the address has no known language", () => {
    expect(visit("/unknown", ["de-DE", "pl-PL", "en"])).toBe("pl");
  });

  it("falls back to the default language", () => {
    expect(visit("/de", ["de-DE", "fr"])).toBe("en");
  });
});
