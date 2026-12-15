import type { Phrase } from "./types";

export const phrasesFixture = [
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
