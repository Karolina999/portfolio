/** Makes the page see a dark theme as the setting of the device. */
const onDarkDevice = {
  onBeforeLoad(window: Window) {
    const { matchMedia } = window;
    window.matchMedia = (query) =>
      matchMedia.call(
        window,
        query === "(prefers-color-scheme: dark)" ? "all" : query,
      );
  },
};

describe("A visitor", () => {
  it("goes from the home page to a project and back", () => {
    cy.viewport(1280, 800);
    cy.visit("/en");
    cy.contains("a", "See all projects").click();
    cy.location("pathname").should("eq", "/en/projects");

    cy.contains("article", "Culinary Planner API")
      .contains("a", "See the project")
      .click();
    cy.location("pathname").should("eq", "/en/projects/culinary-planner-api");
    cy.get("h1").should("have.text", "Culinary Planner API");

    cy.get("nav[aria-label='Breadcrumbs']").contains("a", "Home").click();
    cy.location("pathname").should("eq", "/en");
  });

  it("changes the language without leaving the page", () => {
    cy.viewport(1280, 800);
    cy.visit("/en/projects/portfolio");
    cy.get("header").contains("a:visible", "PL").click();
    cy.location("pathname").should("eq", "/pl/projects/portfolio");
    cy.get("html").should("have.attr", "lang", "pl");
  });

  it("starts with the theme of the device and remembers another choice", () => {
    const themeSwitch = "[role='switch'][aria-label='Dark mode']:visible";

    cy.viewport(1280, 800);
    cy.visit("/en", onDarkDevice);
    cy.get("html").should("have.attr", "data-theme", "dark");

    // The switch turns on once React has started; earlier clicks are lost.
    cy.get(themeSwitch).should("have.attr", "aria-checked", "true").click();
    cy.get("html").should("have.attr", "data-theme", "light");
    cy.visit("/en/projects", onDarkDevice);
    cy.get("html").should("have.attr", "data-theme", "light");
  });

  it("uses the menu on a phone", () => {
    cy.viewport(390, 844);
    cy.visit("/en/projects");
    cy.get("button[aria-label='Menu']").click();
    cy.get("dialog[open]").contains("a", "Contact").click();

    cy.location("pathname").should("eq", "/en");
    cy.location("hash").should("eq", "#contact");
    cy.get("dialog[open]").should("not.exist");
  });
});

describe("Layout", () => {
  for (const width of [320, 390, 640, 768, 1024, 1280, 1440]) {
    it(`fits a screen ${width}px wide`, () => {
      cy.viewport(width, 800);

      for (const page of ["/pl", "/pl/projects/culinary-planner-api"]) {
        cy.visit(page);
        cy.get("header a:visible, header button:visible").each(($control) => {
          const { left, right } = $control[0].getBoundingClientRect();
          expect(left).to.be.at.least(0);
          expect(right).to.be.at.most(width);
        });
        cy.document().then(({ documentElement }) => {
          expect(documentElement.scrollWidth).to.be.at.most(width);
        });
      }
    });
  }
});
