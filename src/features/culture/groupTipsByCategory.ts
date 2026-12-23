import { tipCategoryLabels, type CultureTip, type TipCategory } from "./types";

export const tipCategoryOrder = [
  "safety",
  "money",
  "culture",
  "food",
  "family",
  "transport",
  "lodging",
] as const satisfies readonly TipCategory[];

export type TipGroup = {
  category: TipCategory;
  label: string;
  tips: CultureTip[];
};

export function groupTipsByCategory(tips: readonly CultureTip[]): TipGroup[] {
  const byCategory = Object.groupBy(tips, (tip) => tip.category);

  const groupedTips = tipCategoryOrder.flatMap((category) => {
    const tipsInCategory = byCategory[category];

    if (!tipsInCategory) return [];

    return {
      category,
      label: tipCategoryLabels[category],
      tips: tipsInCategory,
    };
  });
  return groupedTips;
}
