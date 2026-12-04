import { PhraseCard } from "./components/PhraseCard";
import { phrases } from "./data";
import styles from "./Phrases.module.css";

export const Phrases = () => {
  return (
    <>
      <h1>Useful Phrases</h1>
      <ul role="list" className={styles.phraseList}>
        {phrases.map((phrase) => (
          <li key={phrase.id}>
            <PhraseCard phrase={phrase} />
          </li>
        ))}
      </ul>
    </>
  );
};
