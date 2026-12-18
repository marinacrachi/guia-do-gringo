import type { Translation } from "../../../types";

export type GlossaryGroup = {
  id: string;
  title: string;
  words: Translation[];
};
