import { describe, it, expect } from "vitest";
import { toSpeakable } from "./speech";

describe("toSpeakable", () => {
  it("removes a blank at the end of the sentence", () => {
    expect(toSpeakable("Como eu chego na estação ___?")).toBe(
      "Como eu chego na estação?",
    );
  });

  it("removes blanks in the middle of the sentence", () => {
    expect(
      toSpeakable(
        "Pegue o metrô sentido ___, faça baldeação na estação ___ e pegue",
      ),
    ).toBe("Pegue o metrô sentido, faça baldeação na estação e pegue");
  });

  it("keeps a sentence without blanks as it is", () => {
    expect(toSpeakable("A conta, por favor")).toBe("A conta, por favor");
  });
});
