import { describe, it, expect } from "vitest";
import { phrases } from "./data";
import { situationLabels } from "../../types";

describe("phrases data", () => {
  it("has no repeated id", () => {
    const ids = phrases.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(Object.keys(situationLabels))(
    "has at least one phrase for %s",
    (situation) => {
      const phraseMatches = phrases.filter(
        (phrase) => phrase.situation === situation,
      );
      expect(phraseMatches.length).toBeGreaterThan(0);
    },
  );
});
