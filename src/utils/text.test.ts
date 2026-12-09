import { describe, it, expect } from "vitest";
import { normalizeText } from "./text";

describe("normalize NFD", () => {
  it("remove o acento", () => {
    expect("Você".normalize("NFD").replace(/\p{Diacritic}/gu, "")).toBe("Voce");
  });
});

describe("normalizeText", () => {
  it.each([
    ["Você", "voce"],
    ["Não", "nao"],
    ["Maçã", "maca"],
  ])("%s → %s", (input, expected) => {
    expect(normalizeText(input)).toBe(expected);
  });
});



