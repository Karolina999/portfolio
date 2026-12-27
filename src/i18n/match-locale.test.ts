import { matchLocale } from "./match-locale";

describe("matchLocale", () => {
  it.each([
    [null, "en"],
    ["", "en"],
    ["pl", "pl"],
    ["pl-PL,pl;q=0.9,en-US;q=0.8", "pl"],
    ["en-GB,en;q=0.9,pl;q=0.8", "en"],
    ["en;q=0.5,pl;q=0.9", "pl"],
    ["de-DE,de;q=0.9", "en"],
    ["de,pl;q=0.4", "pl"],
    ["pl;q=0,en;q=0.1", "en"],
  ])("maps %p to %s", (header, expected) => {
    expect(matchLocale(header)).toBe(expected);
  });
});
