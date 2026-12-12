import type { Situation, Translation } from "../../../types";

export type Phrase = {
  id: string;
  sentence: Translation;
  replies?: Translation[];
  situation: Situation;
};

export type PhraseFilters = { query: string; situation: Situation | null };
