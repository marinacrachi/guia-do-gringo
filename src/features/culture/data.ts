import type { CultureTip } from "./types";

export const cultureTips = [
  // Culture
  {
    id: "say-hi",
    category: "culture",
    situation: "greetings",
    title: "Greeting people",
    tip: 'In casual settings, people often greet with a kiss on the cheek. Women do it with each other and with men. Between two men, a handshake or a hug is the norm. To say hi, "Oi" and "Olá" work anywhere, and you can also go with the greeting for the time of day.',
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
    tip: 'Leaving takes time: several byes, hugs and invitations to meet again. Start saying goodbye a bit before you actually need to go. If you\'re leaving at night, "Boa noite" works as a goodbye too.',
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
  // Safety
  {
    id: "risky-areas",
    category: "safety",
    situation: "directions",
    title: "Some areas are fine by day, not at night",
    tip: "Downtown areas, like the Centro of São Paulo (around Sé, República and Luz), are busy and OK during the day but get empty and risky at night. Anywhere, avoid empty streets after dark, don't walk on the beach at night, and don't follow a GPS shortcut through an area you don't know: if a street looks empty, turn back. When in doubt, ask a local or take an Uber. If someone tries to rob you, don't react: hand it over.",
    vocabulary: [
      { pt: "É seguro andar por aqui?", en: "Is it safe to walk around here?" },
      { pt: "Rua deserta", en: "Empty street" },
      { pt: "Perigoso", en: "Dangerous" },
      { pt: "Assalto", en: "Robbery" },
    ],
  },
  {
    id: "bus-safety",
    category: "safety",
    situation: "transport",
    title: "Crowded buses and metro: bag in front",
    tip: "Crowded buses and metro cars are where pickpockets work. Keep your backpack on your front and your phone away, especially near the doors, where someone can grab it and jump off. At night, prefer the metro or an Uber over the bus.",
    vocabulary: [
      { pt: "Ônibus lotado", en: "Packed bus" },
      { pt: "Batedor de carteira", en: "Pickpocket" },
      { pt: "Porta", en: "Door" },
    ],
  },
  {
    id: "uber-check",
    category: "safety",
    situation: "transport",
    title: "Check the plate before getting in",
    tip: 'Before getting into an Uber, check that the plate and the car model match the app. Ask "É pra quem?" and let the driver say your name, instead of saying it first. At night, wait inside and only go out when the car arrives.',
    vocabulary: [
      { pt: "Placa", en: "License plate" },
      { pt: "Motorista", en: "Driver" },
      { pt: "Corrida", en: "Ride" },
    ],
  },

  // Money
  {
    id: "tipping",
    category: "money",
    situation: "restaurant",
    title: "The tip is already on the bill",
    tip: "Restaurants and bars usually add a 10% service charge (serviço) to the bill. That's the tip, and it's optional: you can ask to take it off if the service was bad. You don't need to tip on top of it. Tipping Uber drivers, taxis or hotel staff isn't expected.",
    vocabulary: [
      { pt: "Serviço / taxa de serviço", en: "Service charge (the tip)" },
      { pt: "Gorjeta", en: "Tip" },
      {
        pt: "Pode tirar o serviço?",
        en: "Can you take off the service charge?",
      },
    ],
  },
  {
    id: "getting-cash",
    category: "money",
    situation: "general",
    title: "Getting and keeping cash",
    tip: "If you need cash, use ATMs inside banks, malls or the airport, during the day. Avoid ATMs on the street, especially at night. Carry only a little cash and one card, and leave the rest, plus a backup card, in the hotel safe.",
    vocabulary: [
      { pt: "Caixa eletrônico", en: "ATM" },
      { pt: "Dinheiro", en: "Cash" },
      { pt: "Troco", en: "Change" },
    ],
  },

  // Getting around
  {
    id: "stop-the-bus",
    category: "transport",
    situation: "transport",
    title: "Wave to stop the bus",
    tip: "Buses only stop if someone waves them down (dar sinal), so raise your arm when yours is coming. Get on at the front. Inside, press the button or pull the cord before your stop, and get off through the middle or back door.",
    vocabulary: [
      { pt: "Ponto de ônibus", en: "Bus stop" },
      { pt: "Dar sinal", en: "To wave the bus down" },
      { pt: "Catraca", en: "Turnstile" },
      { pt: "Descer", en: "To get off" },
    ],
  },
  {
    id: "paying-transit",
    category: "transport",
    situation: "transport",
    title: "Paying for the metro and the bus",
    tip: "In São Paulo, every turnstile on metro Lines 1, 2, 3 and 15 takes tap-to-pay with a Visa, Mastercard or Elo card or phone. City buses mostly still use the Bilhete Único transit card. In other cities, check before you go: an Uber is often easier.",
    vocabulary: [
      { pt: "Bilhete Único", en: "São Paulo transit card" },
      { pt: "Pode aproximar", en: "You can tap (your card or phone)" },
      { pt: "Baldeação", en: "Transfer (between lines)" },
    ],
  },

  // Hotel & Airbnb
  {
    id: "hotel-check-in",
    category: "lodging",
    situation: "hotel",
    title: "Check-in asks for your passport",
    tip: "Hotels and pousadas fill in a guest record (Ficha Nacional de Registro de Hóspedes) for everyone. Many send a link or QR code to fill it in online before you arrive: without a CPF (the Brazilian tax number), use your passport number. Show your passport at the front desk, then put it back in the safe.",
    vocabulary: [
      { pt: "Reserva", en: "Reservation" },
      { pt: "Recepção", en: "Front desk" },
      { pt: "Ficha", en: "Form" },
      { pt: "Café da manhã incluso", en: "Breakfast included" },
    ],
  },
  {
    id: "airbnb-doorman",
    category: "lodging",
    situation: "hotel",
    title: "Airbnb: the doorman needs your name",
    tip: "Most apartment buildings have a doorman (porteiro) at the gate. The host usually has to give them your names in advance, and the porteiro may ask for an ID. Before arriving, ask the host how you get in and where the key is: with the porteiro, in a lockbox or a door code.",
    vocabulary: [
      { pt: "Porteiro", en: "Doorman" },
      { pt: "Portaria", en: "Building entrance / front desk" },
      { pt: "Interfone", en: "Intercom" },
      { pt: "Chave", en: "Key" },
    ],
  },
] as const satisfies readonly CultureTip[];
