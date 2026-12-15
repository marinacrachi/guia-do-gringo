import { canSpeak, speak } from "../../utils/speech";
import styles from "./SpeakButton.module.css";

type SpeakButtonProps = { text: string };

export const SpeakButton = ({ text }: SpeakButtonProps) => {
  if (!canSpeak()) return null;

  return (
    <button
      type="button"
      className={styles.button}
      aria-label={`Listen: ${text}`}
      onClick={() => speak(text)}
    >
      <span aria-hidden="true">🔊</span>
    </button>
  );
};
