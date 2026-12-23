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
  {
    id: "check-in",
    sentence: {
      pt: "Oi, tenho uma reserva no nome de ___",
      en: "Hi, I have a reservation under the name ___",
    },
    replies: [
      { pt: "Pode me passar o documento?", en: "Can I have your ID?" },
      {
        pt: "Você já preencheu a ficha pelo link?",
        en: "Did you already fill out the form from the link?",
      },
      { pt: "O check-in é a partir das 14h", en: "Check-in starts at 2 p.m." },
      {
        pt: "O café da manhã é das 6h às 10h",
        en: "Breakfast is from 6 to 10 a.m.",
      },
    ],
    situation: "hotel",
  },
  {
    id: "leave-bags",
    sentence: {
      pt: "Posso deixar as malas aqui até o check-in?",
      en: "Can I leave my bags here until check-in?",
    },
    replies: [
      { pt: "Pode, sim", en: "Yes, you can" },
      { pt: "Claro, vou guardar pra você", en: "Sure, I'll keep them for you" },
      { pt: "O quarto já está pronto", en: "The room is already ready" },
    ],
    situation: "hotel",
  },
  {
    id: "wifi-password",
    sentence: {
      pt: "Qual é a senha do Wi-Fi?",
      en: "What's the Wi-Fi password?",
    },
    replies: [
      {
        pt: "Está no papel junto com a chave",
        en: "It's on the paper with the key",
      },
      { pt: "É o número do quarto", en: "It's your room number" },
    ],
    situation: "hotel",
  },
  {
    id: "staying-at-apartment",
    sentence: {
      pt: "Oi, estou hospedado no apartamento ___",
      en: "Hi, I'm staying in apartment ___",
    },
    replies: [
      { pt: "Qual é o seu nome?", en: "What's your name?" },
      {
        pt: "Pode me mostrar um documento?",
        en: "Can you show me an ID?",
      },
      {
        pt: "O dono deixou seu nome aqui",
        en: "The owner left your name here",
      },
      { pt: "A chave está comigo", en: "I have the key" },
    ],
    situation: "hotel",
  },
  {
    id: "bus-goes-here",
    sentence: {
      pt: "Esse ônibus passa aqui?",
      en: "Does this bus go here? (point at the address on your phone)",
    },
    replies: [
      { pt: "Passa, sim", en: "Yes, it does" },
      {
        pt: "Não, você tem que pegar o ___",
        en: "No, you have to take the ___",
      },
      {
        pt: "Pega do outro lado da rua",
        en: "Take it on the other side of the street",
      },
    ],
    situation: "transport",
  },
  {
    id: "tell-me-my-stop",
    sentence: {
      pt: "Pode me avisar quando chegar no meu ponto?",
      en: "Can you tell me when we get to my stop?",
    },
    replies: [
      { pt: "Aviso, sim", en: "Sure, I'll tell you" },
      { pt: "É o próximo", en: "It's the next one" },
      { pt: "Ainda faltam três pontos", en: "Three more stops" },
    ],
    situation: "transport",
  },
  {
    id: "bus-fare",
    sentence: {
      pt: "Como eu pago a passagem?",
      en: "How do I pay the fare?",
    },
    replies: [
      { pt: "Só com Bilhete Único", en: "Only with the Bilhete Único card" },
      { pt: "Pode aproximar o cartão", en: "You can tap your card" },
      { pt: "Não aceita dinheiro", en: "No cash" },
    ],
    situation: "transport",
  },
  {
    id: "uber-who-for",
    sentence: {
      pt: "Oi! É pra quem?",
      en: "Hi! Who's the ride for? (let the driver say your name)",
    },
    replies: [
      { pt: "Pro Nick", en: "For Nick" },
      { pt: "Qual é o seu nome?", en: "What's your name?" },
    ],
    situation: "transport",
  },
  {
    id: "service-included",
    sentence: {
      pt: "O serviço está incluído?",
      en: "Is the service charge included?",
    },
    replies: [
      { pt: "Sim, são 10%", en: "Yes, it's 10%" },
      { pt: "Já está na conta", en: "It's already on the bill" },
      { pt: "Não, é opcional", en: "No, it's optional" },
    ],
    situation: "restaurant",
  },
] as const satisfies readonly Phrase[];
