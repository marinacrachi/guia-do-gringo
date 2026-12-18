import { describe, it, expect } from "vitest";
import { normalizeText, splitVariableText } from "./text";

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

describe("splitVariableText", () => {
  it("marks each part in brackets as varying, even side by side", () => {
    expect(splitVariableText("Vira na [segunda] [direita]")).toEqual([
      { text: "Vira na ", varies: false },
      { text: "segunda", varies: true },
      { text: " ", varies: false },
      { text: "direita", varies: true },
      { text: "", varies: false },
    ]);
  });

  it("returns the whole text as one fixed part when there are no brackets", () => {
    expect(splitVariableText("Não sei, desculpa")).toEqual([
      { text: "Não sei, desculpa", varies: false },
    ]);
  });
});
