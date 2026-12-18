import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, it, expect } from "vitest";
import { Directions } from ".";

// The page has a <Link>, so it needs a router around it.
const renderPage = () =>
  render(
    <MemoryRouter>
      <Directions replies={[{ pt: "Segue reto", en: "Go straight" }]} />
    </MemoryRouter>,
  );

describe("Directions page", () => {
  it("has no Show button before typing", () => {
    renderPage();

    expect(
      screen.queryByRole("button", { name: /show/i }),
    ).not.toBeInTheDocument();
  });

  it("shows the typed address full screen", async () => {
    const user = userEvent.setup();
    renderPage();

    const field = screen.getByRole("textbox", { name: "Where are you going?" });
    await user.type(field, "Avenida Paulista, 1578");
    await user.click(screen.getByRole("button", { name: /show/i }));

    expect(
      screen.getByRole("dialog", { name: /avenida paulista, 1578/i }),
    ).toBeInTheDocument();
  });

  it("links the hint to the field", () => {
    renderPage();

    const field = screen.getByRole("textbox", { name: "Where are you going?" });
    expect(field).toHaveAccessibleDescription(/paste an address/i);
  });
});
