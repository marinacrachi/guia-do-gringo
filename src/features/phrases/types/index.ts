import type { Situation } from "../../../types";

export type PhraseTranslation = {
  pt: string;
  en: string;
};

export type Phrase = {
  id: string;
  sentence: PhraseTranslation;
  replies?: PhraseTranslation[];
  situation: Situation;
};

export type PhraseFilters = { query: string; situation: Situation | null };
