import type { Situation, Translation } from "../../../types";

export type TipCategory =
  | "culture"
  | "safety"
  | "food"
  | "family"
  | "money"
  | "transport"
  | "lodging";

export const tipCategoryLabels: Record<TipCategory, string> = {
  culture: "Culture",
  safety: "Safety",
  food: "Food",
  family: "Family",
  money: "Money",
  transport: "Getting around",
  lodging: "Hotel & Airbnb",
};

export type CultureTip = {
  id: string;
  category: TipCategory;
  situation?: Situation;
  title: string;
  tip: string;
  vocabulary?: Translation[];
};
