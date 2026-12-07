import { useState } from "react";
import { PhraseCard } from "./components/PhraseCard";
import { phrases } from "./data";
import { filterPhrases } from "./filterPhrases";
import styles from "./Phrases.module.css";

export const Phrases = () => {
  const [query, setQuery] = useState("");
  const visiblePhrases = filterPhrases(phrases, { query, situation: null });
  return (
    <>
      <h1>Useful Phrases</h1>
      <label htmlFor="phrase-search">Search phrases</label>
      <input
        id="phrase-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul role="list" className={styles.phraseList}>
        {visiblePhrases.map((phrase) => (
          <li key={phrase.id}>
            <PhraseCard phrase={phrase} />
          </li>
        ))}
      </ul>
    </>
  );
};
