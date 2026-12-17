import { describe, it, expect } from "vitest";
import { filterPhrases } from "./filterPhrases";
import { phrasesFixture } from "./fixture";

describe("filterPhrases", () => {
  it("empty query and situation returns every record", () => {
    expect(
      filterPhrases(phrasesFixture, { query: "", situation: null }),
    ).toEqual(phrasesFixture);
  });

  it("search a phrase without accent and returns results with them", () => {
    const result = filterPhrases(phrasesFixture, {
      query: "voce",
      situation: null,
    });
    expect(result.map((p) => p.id)).toEqual(["a", "d"]);
  });

  it("search for a situation and return only results that match that situation", () => {
    const result = filterPhrases(phrasesFixture, {
      query: "",
      situation: "restaurant",
    });
    expect(result.map((p) => p.id)).toEqual(["c"]);
  });

  it("search for a situation and query and return only results that match that situation", () => {
    const result = filterPhrases(phrasesFixture, {
      query: "ESPOSA",
      situation: "general",
    });
    expect(result.map((p) => p.id)).toEqual(["d"]);
  });

  it("search for the text in english", () => {
    const result = filterPhrases(phrasesFixture, {
      query: "wife",
      situation: null,
    });
    expect(result.map((p) => p.id)).toEqual(["d"]);
  });

  it("search for a situation and query with no matches and return zero results", () => {
    const result = filterPhrases(phrasesFixture, {
      query: "ingles",
      situation: "restaurant",
    });
    expect(result).toEqual([]);
  });
});
