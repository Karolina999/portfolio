const pages = [
  "",
  "/projects",
  "/projects/culinary-planner",
  "/projects/culinary-planner-api",
  "/projects/portfolio",
  "/markdown",
];

const files = {
  "/cv/Karolina_Sredniawa_CV_EN.pdf": "application/pdf",
  "/cv/Karolina_Sredniawa_CV_PL.pdf": "application/pdf",
  "/en/markdown.md": "text/markdown",
  "/pl/markdown.md": "text/markdown",
  "/en/share/home.png": "image/png",
  "/pl/share/portfolio.png": "image/png",
  "/sitemap.xml": "application/xml",
  "/robots.txt": "text/plain",
};

/** Addresses that already answered, as most links repeat on every page. */
const checked = new Set<string>();

describe("Pages", () => {
  for (const locale of ["en", "pl"]) {
    for (const page of pages) {
      const address = `/${locale}${page}`;

      it(`${address} has one heading and working links`, () => {
        cy.visit(address);
        cy.get("html").should("have.attr", "lang", locale);
        cy.get("h1").should("have.length", 1);
        cy.title().should("contain", "Karolina Średniawa");

        cy.get<HTMLAnchorElement>("a[href^='/'], a[href^='#']").then(
          ($links) => {
            const links = new Set($links.get().map(({ href }) => href));

            links.forEach((href) => {
              const { pathname, hash } = new URL(href);
              if (pathname === address) {
                // Browsers scroll to the top for #top without such an element.
                if (hash && hash !== "#top") cy.get(hash).should("exist");
              } else if (!checked.has(pathname)) {
                checked.add(pathname);
                cy.request(pathname).its("status").should("eq", 200);
              }
            });
          },
        );
      });
    }
  }

  it("sends visitors to the language of their browser", () => {
    const headers = { "accept-language": "pl-PL,pl;q=0.9,en;q=0.8" };

    cy.request({ url: "/", headers, followRedirect: false }).then(
      ({ status, redirectedToUrl }) => {
        expect(status).to.eq(307);
        expect(redirectedToUrl).to.match(/\/pl$/);
      },
    );
  });

  it("answers unknown addresses with 404", () => {
    for (const url of ["/de", "/en/projects/unknown", "/en/share/x.png"]) {
      cy.request({ url, failOnStatusCode: false })
        .its("status")
        .should("eq", 404);
    }
  });

  it("shows the way back on unknown addresses", () => {
    cy.visit("/pl/unknown", { failOnStatusCode: false });

    cy.contains("h1", "Tej strony nie ma.").should("be.visible");
    cy.contains("a", "Wróć na stronę główną").should(
      "have.attr",
      "href",
      "/pl",
    );
    cy.contains("h1", "This page").should("not.be.visible");
  });

  it("serves the files", () => {
    Object.entries(files).forEach(([url, type]) => {
      cy.request({ url, encoding: "binary" })
        .its("headers.content-type")
        .should("contain", type);
    });
  });
});
