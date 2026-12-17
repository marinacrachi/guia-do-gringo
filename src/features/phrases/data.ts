import type { Phrase } from "./types";

export const phrases = [
  {
    id: "where-is-bathroom",
    sentence: {
      pt: "Onde fica o banheiro?",
      en: "Where is the bathroom?",
    },
    replies: [
      { pt: "Lá no fundo, à direita", en: "At the back, on the right" },
      { pt: "Lá em cima", en: "Upstairs" },
      { pt: "Lá embaixo", en: "Downstairs" },
      { pt: "Só pra clientes", en: "Customers only" },
      { pt: "Não temos banheiro", en: "We don't have a bathroom" },
    ],
    situation: "directions",
  },
  {
    id: "speak-english",
    sentence: {
      pt: "Você fala inglês?",
      en: "Do you speak English?",
    },
    replies: [
      {
        pt: "Não, me desculpe",
        en: "No, I'm sorry",
      },
      { pt: "Sim, falo", en: "Yes, I do" },
      { pt: "No English", en: "No English (a common answer)" },
    ],
    situation: "general",
  },
  {
    id: "how-to-get-station",
    sentence: {
      pt: "Como eu chego na estação ___?",
      en: "How do I get to ___ station?",
    },
    replies: [
      {
        pt: "Pegue o metrô sentido ___, faça baldeação na estação ___ e pegue o metrô sentido ___",
        en: "Take the metro toward ___, transfer at ___ station, and take the metro toward ___",
      },
      { pt: "Siga reto e vire à esquerda", en: "Go straight and turn left" },
    ],
    situation: "directions",
  },
  {
    id: "where-is-wife",
    sentence: {
      pt: "Você viu minha esposa?",
      en: "Have you seen my wife?",
    },
    replies: [
      {
        pt: "Não vi, desculpa",
        en: "I haven't seen her, sorry",
      },
      { pt: "Sim, ela foi por ali", en: "Yes, she went that way" },
    ],
    situation: "general",
  },
  {
    id: "ask-for-bill",
    sentence: {
      pt: "A conta, por favor",
      en: "Can I have the bill, please?",
    },
    replies: [
      { pt: "Opa!", en: "Sure!" },
      { pt: "Claro!", en: "Of course!" },
      { pt: "É pra já!", en: "Right away!" },
      { pt: "Precisa da maquininha?", en: "Do you need the card machine?" },
      { pt: "Tudo junto ou separado?", en: "Is this together or separate?" },
      {
        pt: "CPF na nota?",
        en: "Do you want your SIN on the receipt? (not valid for gringos, very unlikely)",
      },
    ],
    situation: "restaurant",
  },
  {
    id: "no-ice",
    sentence: {
      pt: "Sem gelo, por favor",
      en: "No ice, please",
    },
    replies: [
      { pt: "Pode deixar!", en: "Sure thing!" },
      { pt: "Com limão?", en: "With lime?" },
      { pt: "Quer um copo?", en: "Do you want a glass?" },
    ],
    situation: "restaurant",
  },
  {
    id: "still-water",
    sentence: {
      pt: "Uma água sem gás, por favor",
      en: "A still water, please",
    },
    replies: [
      {
        pt: "Natural ou gelada?",
        en: "Room temperature or cold?",
      },
      { pt: "Pequena ou grande?", en: "Small or large?" },
      { pt: "Só temos com gás", en: "We only have sparkling" },
    ],
    situation: "restaurant",
  },
  {
    id: "meeting-someone",
    sentence: {
      pt: "Oi, tudo bem? Nick, prazer!",
      en: "Hi, how are you? Nick, nice to meet you!",
    },
    replies: [
      {
        pt: "Olá, prazer!",
        en: "Hi, nice to meet you!",
      },
      { pt: "Tudo, e você?", en: "Good, and you?" },
      { pt: "Tudo ótimo!", en: "All great!" },
      { pt: "Tudo joia!", en: "All good!" },
      { pt: "Tudo certo!", en: "All good!" },
      { pt: "Prazer, Nick!", en: "Nice to meet you, Nick!" },
    ],
    situation: "greetings",
  },
] as const satisfies readonly Phrase[];
