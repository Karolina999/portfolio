import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, ButtonLink, IconButton } from "./button";
import { Icon } from "./icon";
import { RichText } from "./rich-text";
import { SectionHeading } from "./section-heading";

describe("Button", () => {
  it("does not submit forms by default", () => {
    render(<Button>Copy</Button>);

    expect(screen.getByRole("button", { name: "Copy" })).toHaveAttribute(
      "type",
      "button",
    );
  });

  it("calls the click handler", async () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Copy</Button>);

    await userEvent.click(screen.getByRole("button", { name: "Copy" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("keeps decorative icons out of the accessible name", () => {
    render(
      <ButtonLink href="#projects">
        See my work
        <Icon name="arrow-right" />
      </ButtonLink>,
    );

    expect(screen.getByRole("link", { name: "See my work" })).toHaveAttribute(
      "href",
      "#projects",
    );
  });

  it("names icon-only buttons", () => {
    render(<IconButton icon="moon" aria-label="Dark mode" />);

    expect(
      screen.getByRole("button", { name: "Dark mode" }),
    ).toBeInTheDocument();
  });
});

describe("SectionHeading", () => {
  it("reads as one sentence", () => {
    render(
      <SectionHeading
        eyebrow="Selected projects"
        title="Things I've"
        emphasis="built."
      />,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Things I've built." }),
    ).toBeInTheDocument();
  });
});

describe("RichText", () => {
  it("shows the words between asterisks in bold", () => {
    const { container } = render(<RichText text="I use **React** daily." />);

    expect(container).toHaveTextContent("I use React daily.");
    expect(screen.getByText("React").tagName).toBe("STRONG");
  });
});
