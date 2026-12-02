export type SectionId = "phrases" | "culture" | "directions" | "chat";

export type Section = {
  id: SectionId;
  title: string;
};

export type Situation = "restaurant" | "directions" | "greetings" | "general";

export const situationLabels: Record<Situation, string> = {
  restaurant: "Restaurant",
  directions: "Directions",
  greetings: "Greetings",
  general: "General",
};
