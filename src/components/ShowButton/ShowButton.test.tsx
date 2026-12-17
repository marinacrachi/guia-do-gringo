import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { ShowButton } from ".";

describe("ShowButton", () => {
  it("has no dialog before clicking", () => {
    render(<ShowButton text="Sem gelo" />);

    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens a dialog named after the text, in Portuguese", async () => {
    const user = userEvent.setup();
    render(<ShowButton text="Sem gelo" />);

    await user.click(screen.getByRole("button", { name: "Show: Sem gelo" }));

    const dialog = screen.getByRole("dialog", { name: "Sem gelo" });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText("Sem gelo")).toHaveAttribute("lang", "pt-BR");
  });

  it("shows the translation when there is one", async () => {
    const user = userEvent.setup();
    render(<ShowButton text="Sem gelo" translation="No ice" />);

    await user.click(screen.getByRole("button", { name: "Show: Sem gelo" }));

    expect(screen.getByText("No ice")).toBeInTheDocument();
  });

  it("closes when clicking Close", async () => {
    const user = userEvent.setup();
    render(<ShowButton text="Sem gelo" />);

    await user.click(screen.getByRole("button", { name: "Show: Sem gelo" }));
    await user.click(screen.getByRole("button", { name: "Close" }));

    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
