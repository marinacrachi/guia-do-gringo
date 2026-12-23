import { describe, it, expect } from "vitest";
import { cultureTips } from "./data";
import { tipCategoryLabels } from "./types";
import { tipCategoryOrder } from "./groupTipsByCategory";

describe("cultureTips data", () => {
  it("has no repeated id", () => {
    const ids = cultureTips.map((tip) => tip.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(Object.keys(tipCategoryLabels))(
    "has at least one tip for %s",
    (category) => {
      const tipMatches = cultureTips.filter((tip) => tip.category === category);
      expect(tipMatches.length).toBeGreaterThan(0);
    },
  );

  it("puts every category in the page order", () => {
    expect([...tipCategoryOrder].sort()).toEqual(
      Object.keys(tipCategoryLabels).sort(),
    );
  });
});
