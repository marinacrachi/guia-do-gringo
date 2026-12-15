import type { CultureTip } from "./types";

export const cultureTips = [
  // Culture
  {
    id: "say-hi",
    category: "culture",
    situation: "greetings",
    title: "Greeting people",
    tip: "In casual settings, people often greet with a kiss on the cheek. Women do it with each other and with men. Between two men, a handshake or a hug is the norm. To say hi, \"Oi\" and \"Olá\" work anywhere, and you can also go with the greeting for the time of day.",
    vocabulary: [
      { pt: "Oi / Olá", en: "Hi / Hello" },
      { pt: "Bom dia", en: "Good morning" },
      { pt: "Boa tarde", en: "Good afternoon" },
      { pt: "Boa noite", en: "Good evening" },
      { pt: "Beijinho", en: "Cheek kiss" },
    ],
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
    tip: "Leaving takes time: several byes, hugs and invitations to meet again. Start saying goodbye a bit before you actually need to go. If you're leaving at night, \"Boa noite\" works as a goodbye too.",
    vocabulary: [
      { pt: "Tchau", en: "Bye" },
      { pt: "Até mais", en: "See you later" },
      { pt: "Até logo", en: "See you soon (when you'll be back)" },
      { pt: "Boa noite", en: "Good night (when leaving at night)" },
      { pt: "Vamos marcar!", en: "Let's set something up!" },
    ],
  },
  {
    id: "warm-friends",
    category: "culture",
    situation: "general",
    title: "Brazilians are warm",
    tip: "Among friends, Brazilians are very affectionate: lots of hugs, kisses on the cheek and even an \"Eu te amo\" between friends. It's normal and doesn't mean anything more than friendship.",
    vocabulary: [
      { pt: "Abraço", en: "Hug" },
      { pt: "Eu te amo", en: "I love you" },
    ],
  },
  {
    id: "toilet-paper",
    category: "culture",
    situation: "general",
    title: "Toilet paper goes in the bin",
    tip: "Unfortunately, in most places the plumbing can't handle toilet paper. Throw it in the small trash can next to the toilet, not in the toilet.",
    vocabulary: [
      { pt: "Lixo", en: "Trash can" },
      { pt: "Papel higiênico", en: "Toilet paper" },
    ],
  },

  // Food
  {
    id: "sharing-food",
    category: "food",
    situation: "restaurant",
    title: "Sharing is the norm",
    tip: "Appetizers and portions (porções) are usually shared by the whole table. If you know the person and you're having something interesting, like a different drink, it's common to offer them a taste. But nobody will take food from your own plate or drink from your glass without asking.",
    vocabulary: [
      { pt: "Porção", en: "Shared plate" },
      { pt: "Vamos dividir?", en: "Shall we share?" },
      { pt: "Quer provar?", en: "Want to try it?" },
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
    id: "food-to-avoid",
    category: "food",
    situation: "general",
    title: "What not to eat or drink",
    tip: "Be careful with street stalls and vendors, ice when you don't know where it came from, and food that spoils fast in the heat (like seafood sold by vendors on the beach). Tap water isn't something people drink: ask for bottled or filtered water.",
    vocabulary: [
      { pt: "Ambulante", en: "Street vendor" },
      { pt: "Sem gelo", en: "No ice" },
      { pt: "Água sem gás", en: "Still water" },
      { pt: "Água filtrada", en: "Filtered water" },
    ],
  },

  // Safety
  {
    id: "phone-out-of-sight",
    category: "safety",
    situation: "general",
    title: "Keep your phone out of sight",
    tip: "Don't leave your phone showing in a pocket or use it carelessly where it could be snatched: on the street, on public transport and even in an Uber. Brazilians call this 'dar bobeira'. It's safer to use it indoors (shops, malls, restaurants), and very carefully inside an Uber. In general, watch what the locals do and stay alert.",
    vocabulary: [
      { pt: "Dar bobeira", en: "To be careless" },
      { pt: "Celular", en: "Cell phone" },
    ],
  },
  {
    id: "belongings-safe",
    category: "safety",
    situation: "directions",
    title: "Keep your belongings safe",
    tip: "Wear your backpack on the front of your body in crowded places, look around you, and don't keep things in your pockets: pickpockets exist. Never leave your things unattended, they will disappear. If you feel unsure, a money belt that goes under your clothes is worth it.",
    vocabulary: [
      { pt: "Mochila", en: "Backpack" },
      { pt: "Lotado", en: "Packed" },
      { pt: "Pochete", en: "Fanny pack / money belt" },
    ],
  },
  {
    id: "documents",
    category: "safety",
    situation: "general",
    title: "Leave your passport at the hotel",
    tip: "Keep your passport at the hotel, ideally in the safe or hidden in your luggage. When you go out, carry another ID and a scan of your passport and eVisa on your phone.",
    vocabulary: [
      { pt: "Passaporte", en: "Passport" },
      { pt: "Cofre", en: "Safe" },
      { pt: "Documento", en: "ID" },
    ],
  },

  // Money
  {
    id: "paying",
    category: "money",
    situation: "general",
    title: "Always pay in reais",
    tip: "Tap to pay with your phone or a physical card works almost everywhere. With a Canadian card, always choose to pay in BRL (Brazilian reais): picking CAD on a terminal or ATM triggers Dynamic Currency Conversion, which adds a 3% to 10% markup. You don't need much cash, since most places take Pix, the instant transfer Brazilians use.",
    vocabulary: [
      { pt: "Débito ou crédito?", en: "Debit or credit?" },
      { pt: "Pode aproximar", en: "You can tap (your card or phone)" },
      { pt: "Pix", en: "Brazilian instant transfer" },
    ],
  },

  // Family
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
  {
    id: "meeting-family",
    category: "family",
    situation: "greetings",
    title: "Meeting the family",
    tip: "There isn't much formality. Don't call anyone \"senhor\" or \"senhora\" (sir / ma'am), or you'll get told off for making them feel old. Expect a hug and a kiss on the cheek, but a handshake is also possible: there's no way to know.",
    vocabulary: [
      { pt: "Prazer!", en: "Nice to meet you!" },
      { pt: "Senhor / Senhora", en: "Sir / Ma'am (too formal)" },
    ],
  },
  {
    id: "shoes-indoors",
    category: "family",
    situation: "general",
    title: "Shoes on at home",
    tip: "Unlike in Canada, it's common to keep your shoes on inside people's homes. If the hosts are barefoot or in flip-flops, just ask.",
    vocabulary: [
      { pt: "Posso entrar de sapato?", en: "Can I keep my shoes on?" },
      { pt: "Chinelo", en: "Flip-flops" },
    ],
  },
] as const satisfies readonly CultureTip[];
