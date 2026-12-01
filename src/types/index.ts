export type SectionId = "essential-phrases" | "culture" | "transit";

export type Section = {
  id: SectionId;
  title: string;
};

export type Situation = "restaurant" | "bathroom" | "directions" | "greetings";

export const situationLabels: Record<Situation, string> = {
  restaurant: "Restaurant",
  bathroom: "Bathroom",
  directions: "Directions",
  greetings: "Greetings",
};
