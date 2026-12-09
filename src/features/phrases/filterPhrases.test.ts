import { describe, it, expect } from "vitest";
import { filterPhrases } from "./filterPhrases";
import type { Phrase } from "./types";

const fixture = [
  {
    id: "a",
    sentence: { pt: "Você fala inglês?", en: "Do you speak English?" },
    situation: "general",
  },
  {
    id: "b",
    sentence: { pt: "Onde fica o banheiro?", en: "Where is the bathroom?" },
    situation: "directions",
  },
  {
    id: "c",
    sentence: { pt: "A conta, por favor", en: "Can I have the bill, please?" },
    situation: "restaurant",
  },
  {
    id: "d",
    sentence: { pt: "Você viu minha esposa?", en: "Have you seen my wife?" },
    situation: "general",
  },
] satisfies Phrase[];

// busca sem acento acha frase com acento ('voce');
// busca em inglês e em maiúscula ('BILL');
// filtro por situação sozinho;
// situação e query juntas (as duas têm que bater);
// nada bate → [] (use toEqual([]), não toBe: toBe compara referência).

describe("filterPhrases", () => {
  it("empty query and situation returns every record", () => {
    expect(filterPhrases(fixture, { query: "", situation: null })).toEqual(
      fixture,
    );
  });

  it("search a phrase without accent and returns results with them", () => {
    const result = filterPhrases(fixture, { query: "voce", situation: null });
    expect(result.map((p) => p.id)).toEqual(["a", "d"]);
  });

  it("search for a situation and return only results that match that situation", () => {
    const result = filterPhrases(fixture, {
      query: "",
      situation: "restaurant",
    });
    expect(result.map((p) => p.id)).toEqual(["c"]);
  });

  it("search for a situation and query and return only results that match that situation", () => {
    const result = filterPhrases(fixture, {
      query: "ESPOSA",
      situation: "general",
    });
    expect(result.map((p) => p.id)).toEqual(["d"]);
  });

  it("search for the text in english", () => {
    const result = filterPhrases(fixture, {
      query: "wife",
      situation: null,
    });
    expect(result.map((p) => p.id)).toEqual(["d"]);
  });

  it("search for a situation and query with no matches and return zero results", () => {
    const result = filterPhrases(fixture, {
      query: "ingles",
      situation: "restaurant",
    });
    expect(result).toEqual([]);
  });
});
