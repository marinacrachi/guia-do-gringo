export type TextPart = { text: string; varies: boolean };

export const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();

export const splitVariableText = (text: string): TextPart[] =>
  text.split(/\[(.+?)\]/).map((part, index) => ({
    text: part,
    varies: index % 2 === 1,
  }));
