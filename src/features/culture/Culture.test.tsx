import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Culture } from ".";
import type { CultureTip } from "./types";

// Same idea as the function test: shuffled and with no "family" tip.
const fixture = [
  { id: "a", category: "food", title: "Food tip A", tip: "..." },
  { id: "b", category: "safety", title: "Safety tip B", tip: "..." },
  { id: "c", category: "food", title: "Food tip C", tip: "..." },
  { id: "d", category: "culture", title: "Culture tip D", tip: "..." },
] satisfies CultureTip[];

describe("Culture page", () => {
  it("shows the category sections in the right order", () => {
    render(<Culture tips={fixture} />);

    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings.map((h) => h.textContent)).toEqual([
      "Safety (1)",
      "Culture (1)",
      "Food (2)",
    ]);
  });

  it("puts each tip inside its own category section", () => {
    render(<Culture tips={fixture} />);

    const food = screen.getByRole("region", { name: /food/i });
    expect(
      within(food).getByRole("heading", { name: "Food tip A" }),
    ).toBeInTheDocument();
    expect(
      within(food).queryByRole("heading", { name: "Safety tip B" }),
    ).not.toBeInTheDocument();
  });

  it("doesn't show a section for a category with no tips", () => {
    render(<Culture tips={fixture} />);

    expect(
      screen.queryByRole("region", { name: /family/i }),
    ).not.toBeInTheDocument();
  });
});
