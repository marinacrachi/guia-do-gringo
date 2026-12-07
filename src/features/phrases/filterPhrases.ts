import { normalizeText } from "../../utils/text";
import type { Phrase, PhraseFilters } from "./types";

export function filterPhrases(
  list: readonly Phrase[],
  filters: PhraseFilters,
): Phrase[] {
  const normalizedQuery = normalizeText(filters.query);
  const filteredPhrases = list.filter((p) => {
    if (filters.situation && filters.situation !== p.situation) return false;
    if (normalizedQuery === "") return true;
    return (
      normalizeText(p.sentence.pt).includes(normalizedQuery) ||
      normalizeText(p.sentence.en).includes(normalizedQuery)
    );
  });
  return filteredPhrases;
}
