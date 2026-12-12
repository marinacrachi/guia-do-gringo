import { describe, it, expect } from "vitest";
import { groupTipsByCategory } from "./groupTipsByCategory";
import type { CultureTip } from "./types";

// Shuffled on purpose (food, safety, food, culture) and with no "family" tip.
const fixture = [
  { id: "a", category: "food", title: "A", tip: "..." },
  { id: "b", category: "safety", title: "B", tip: "..." },
  { id: "c", category: "food", title: "C", tip: "..." },
  { id: "d", category: "culture", title: "D", tip: "..." },
] satisfies CultureTip[];

describe("groupTipsByCategory", () => {
  it("returns the groups in tipCategoryOrder, even when the tips are shuffled", () => {
    const result = groupTipsByCategory(fixture);
    expect(result.map((g) => g.category)).toEqual([
      "safety",
      "culture",
      "food",
    ]);
  });

  it("leaves out categories with no tips", () => {
    const result = groupTipsByCategory(fixture);
    expect(result.map((g) => g.category)).not.toContain("family");
  });

  it("keeps the original order of the tips inside a group", () => {
    const food = groupTipsByCategory(fixture).find(
      (g) => g.category === "food",
    );
    expect(food?.tips.map((t) => t.id)).toEqual(["a", "c"]);
  });

  it("returns an empty array when there are no tips", () => {
    expect(groupTipsByCategory([])).toEqual([]);
  });
});
