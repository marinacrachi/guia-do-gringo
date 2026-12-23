export type SectionId = "phrases" | "culture" | "directions" | "chat";

export const isSituation = (value: string | null): value is Situation =>
  value !== null && Object.hasOwn(situationLabels, value);

export type Situation =
  | "restaurant"
  | "directions"
  | "greetings"
  | "general"
  | "hotel"
  | "transport";

export const situationLabels: Record<Situation, string> = {
  restaurant: "Restaurant",
  directions: "Directions",
  greetings: "Greetings",
  general: "General",
  hotel: "Hotel",
  transport: "Transport",
};

export type Translation = {
  pt: string;
  en: string;
};
