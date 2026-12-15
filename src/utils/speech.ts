export const canSpeak = (): boolean => "speechSynthesis" in window;

export const toSpeakable = (text: string): string => text.replace(/\s*_+/g, "");

export const speak = (text: string) => {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(toSpeakable(text));
  u.lang = "pt-BR";
  u.rate = 0.9;
  speechSynthesis.speak(u);
};
