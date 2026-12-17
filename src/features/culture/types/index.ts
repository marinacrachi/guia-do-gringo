import type { Situation, Translation } from "../../../types";

export type TipCategory = "culture" | "safety" | "food" | "family" | "money";

export const tipCategoryLabels: Record<TipCategory, string> = {
  culture: "Culture",
  safety: "Safety",
  food: "Food",
  family: "Family",
  money: "Money",
};

export type CultureTip = {
  id: string;
  category: TipCategory;
  situation?: Situation;
  title: string;
  tip: string;
  vocabulary?: Translation[];
};
