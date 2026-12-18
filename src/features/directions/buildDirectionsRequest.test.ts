import { describe, it, expect } from "vitest";
import { buildDirectionsRequest } from "./buildDirectionsRequest";

describe("buildDirectionsRequest", () => {
  it("returns null when there's only whitespace", () => {
    const result = buildDirectionsRequest("    ");
    expect(result).toBe(null);
  });

  it("builds the question with the trimmed destination", () => {
    const result = buildDirectionsRequest("  MASP ");
    expect(result).toEqual({
      pt: "Oi, você poderia me ajudar a chegar aqui? ⇒ MASP",
      en: "Hi, could you help me get here? ⇒ MASP",
    });
  });
});
