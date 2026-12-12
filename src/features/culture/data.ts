import type { CultureTip } from "./types";

export const cultureTips = [
  {
    id: "say-hi",
    category: "culture",
    situation: "greetings",
    title: "Greeting people",
    tip: "In casual settings, people often greet with a kiss on the cheek. Women do it with each other and with men. Between two men, a handshake or a hug is the norm.",
    vocabulary: [{ pt: "Beijinho", en: "Cheek kiss" }],
  },
  {
    id: "flexible-time",
    category: "culture",
    situation: "general",
    title: "Time is flexible",
    tip: "Meeting times, especially for casual plans, are more of a suggestion than a fixed time. Don't be surprised if people show up late, or if you're the first one there.",
    vocabulary: [
      { pt: "Atrasado", en: "Late" },
      { pt: "Já tô chegando!", en: "I'm almost there!" },
    ],
  },
  {
    id: "long-goodbyes",
    category: "culture",
    situation: "greetings",
    title: "Goodbyes take a while",
    tip: "Leaving takes time: several byes, hugs and invitations to meet again. Start saying goodbye a bit before you actually need to go.",
    vocabulary: [
      { pt: "Tchau", en: "Bye" },
      { pt: "Vamos marcar!", en: "Let's set something up!" },
      { pt: "Até mais", en: "See you later" },
    ],
  },
  {
    id: "sharing-food",
    category: "food",
    situation: "restaurant",
    title: "Sharing is the norm",
    tip: "At bars, people order portions and drinks to share with the whole table. It's a social moment, so dig in and offer to others too.",
    vocabulary: [
      { pt: "Porção", en: "Shared plate" },
      { pt: "Vamos dividir?", en: "Shall we share?" },
    ],
  },
  {
    id: "insisting-food",
    category: "food",
    situation: "general",
    title: "They will insist you eat",
    tip: "People often offer you food more than once and keep insisting, even after you say no. It's a sign of care, not pressure.",
    vocabulary: [
      { pt: "Estou satisfeito", en: "I'm full" },
      { pt: "Só um pouquinho", en: "Just a little bit" },
    ],
  },
  {
    id: "phone-out-of-sight",
    category: "safety",
    situation: "general",
    title: "Keep your phone out of sight",
    tip: "Don't leave your phone showing in a pocket or use it carelessly where it could be snatched: on the street, on public transport and even in an Uber. Brazilians call this 'dar bobeira'.",
    vocabulary: [
      { pt: "Dar bobeira", en: "To be careless" },
      { pt: "Celular", en: "Cell phone" },
    ],
  },
  {
    id: "backpack-front",
    category: "safety",
    situation: "directions",
    title: "Backpack in front",
    tip: "On crowded buses and subway cars, wear your backpack on the front of your body. Lots of people do it, so nobody will find it strange.",
    vocabulary: [
      { pt: "Mochila", en: "Backpack" },
      { pt: "Lotado", en: "Packed" },
    ],
  },
  {
    id: "offer-help",
    category: "family",
    situation: "general",
    title: "Offer to help",
    tip: "Offer to help at someone's home, like clearing the plates or washing the dishes, even if the hosts say no. Don't insist too much, but don't skip offering.",
    vocabulary: [
      { pt: "Posso ajudar?", en: "Can I help?" },
      { pt: "Imagina!", en: "Don't worry about it!" },
    ],
  },
  {
    id: "ask-questions",
    category: "family",
    situation: "greetings",
    title: "Ask questions",
    tip: "Even with the language barrier, asking questions and showing genuine interest helps break the ice. People will love that you're trying to speak Portuguese.",
    vocabulary: [
      { pt: "Que legal!", en: "That's cool!" },
      { pt: "Como assim?", en: "What do you mean?" },
    ],
  },
] as const satisfies readonly CultureTip[];
