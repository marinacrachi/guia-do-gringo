import type { Situation } from "../../../types";

export type TipCategory = "culture" | "safety" | "food" | "family";

export type CultureTip = {
  id: string;
  category: TipCategory;
  situation?: Situation;
  tip: string;
  vocabulary?: string[];
};

