import type { Translation } from "../../types";
import type { GlossaryGroup } from "./types";

export const directionReplies = [
  {
    pt: "Segue reto e vira na [primeira] à [direita]",
    en: "Go straight and take the [first] [right]",
  },
  { pt: "Segue reto toda vida", en: "Just keep going straight" },
  { pt: "Vira na [segunda] à [esquerda]", en: "Take the [second] [left]" },
  {
    pt: "Fica uns [dois] quarteirões pra [baixo]",
    en: "It's about [two] blocks [down] that way",
  },
  { pt: "Fica em frente à [farmácia]", en: "It's across from the [pharmacy]" },
  {
    pt: "É logo ali, do lado da [padaria]. Não tem erro!",
    en: "It's right there, next to the [bakery]. You can't miss it!",
  },
  {
    pt: "É longe, melhor pegar um [Uber]",
    en: "It's far, better take an [Uber]",
  },
  { pt: "Não sei, desculpa", en: "Sorry, I don't know" },
] as const satisfies readonly Translation[];

export const directionGlossary = [
  {
    id: "which-way",
    title: "Which way",
    words: [
      { pt: "Direita", en: "Right" },
      { pt: "Esquerda", en: "Left" },
      { pt: "Reto", en: "Straight ahead" },
      { pt: "Pra cima / pra baixo", en: "Up / down the street" },
      { pt: "Volta", en: "Go back" },
      { pt: "Do outro lado da rua", en: "Across the street" },
    ],
  },
  {
    id: "which-one",
    title: "Which one",
    words: [
      { pt: "Primeira", en: "First" },
      { pt: "Segunda", en: "Second" },
      { pt: "Terceira", en: "Third" },
      { pt: "Última", en: "Last" },
    ],
  },
  {
    id: "how-far",
    title: "How far",
    words: [
      { pt: "Pertinho", en: "Really close" },
      { pt: "Logo ali", en: "Just over there" },
      { pt: "Ali do lado", en: "Right next to it" },
      { pt: "Dá pra ir a pé", en: "You can walk there" },
      { pt: "Longe", en: "Far" },
    ],
  },
  {
    id: "on-the-street",
    title: "On the street",
    words: [
      { pt: "Esquina", en: "Corner" },
      { pt: "Quarteirão", en: "Block" },
      { pt: "Farol / semáforo", en: "Traffic light" },
      { pt: "Faixa de pedestre", en: "Crosswalk" },
      { pt: "Rotatória / balão", en: "Roundabout" },
      { pt: "Calçada", en: "Sidewalk" },
      { pt: "Ponto de ônibus", en: "Bus stop" },
    ],
  },
  {
    id: "subway",
    title: "Subway",
    words: [
      { pt: "Estação", en: "Station" },
      { pt: "Linha", en: "Line (each one has a color and a number)" },
      { pt: "Sentido", en: "Toward (the last station of the line)" },
      { pt: "Baldeação", en: "Transfer (changing lines)" },
      { pt: "Saída", en: "Exit" },
    ],
  },
  {
    id: "landmarks",
    title: "Landmarks",
    words: [
      { pt: "Padaria", en: "Bakery (and coffee counter)" },
      { pt: "Farmácia", en: "Pharmacy" },
      { pt: "Mercado", en: "Grocery store" },
      { pt: "Banca de jornal", en: "Newsstand" },
      { pt: "Posto de gasolina", en: "Gas station" },
      { pt: "Praça", en: "Square" },
      { pt: "Igreja", en: "Church" },
    ],
  },
] as const satisfies readonly GlossaryGroup[];
