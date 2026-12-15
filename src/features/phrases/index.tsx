import { useState } from "react";
import { PhraseCard } from "./components/PhraseCard";
import { phrases as allPhrases } from "./data";
import { filterPhrases } from "./filterPhrases";
import styles from "./Phrases.module.css";
import { useSearchParams } from "react-router";
import { isSituation, situationLabels } from "../../types";
import type { Phrase } from "./types";

type PhrasesProps = { phrases?: readonly Phrase[] };

export const Phrases = ({ phrases = allPhrases }: PhrasesProps) => {
  const [query, setQuery] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const rawParam = searchParams.get("situation");
  const situationFilter = isSituation(rawParam) ? rawParam : null;

  const visiblePhrases = filterPhrases(phrases, {
    query,
    situation: situationFilter,
  });

  const changeSituationFilter = (id: string) => {
    if (id === "") {
      setSearchParams((prev) => {
        prev.delete("situation");
        return prev;
      });
      return;
    }

    setSearchParams((prev) => {
      prev.set("situation", id);
      return prev;
    });
  };

  const clearFilters = () => {
    setQuery("");
    changeSituationFilter("");
  };

  return (
    <>
      <h1>Useful Phrases</h1>
      <ul className={styles.situationList}>
        <li>
          <button
            className={styles.situationButton}
            type="button"
            aria-pressed={situationFilter === null}
            onClick={() => changeSituationFilter("")}
          >
            All
          </button>
        </li>

        {Object.entries(situationLabels).map(([id, label]) => (
          <li key={id}>
            <button
              className={styles.situationButton}
              type="button"
              aria-pressed={situationFilter === id}
              onClick={() => changeSituationFilter(id)}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
      <label htmlFor="phrase-search" className={styles.searchLabel}>
        Search phrases
      </label>
      <input
        id="phrase-search"
        type="search"
        className={styles.searchInput}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p role="status" className={styles.searchStatus}>
        {visiblePhrases.length}{" "}
        {visiblePhrases.length === 1 ? "phrase" : "phrases"} found
      </p>
      {visiblePhrases.length > 0 ? (
        <ul role="list" className={styles.phraseList}>
          {visiblePhrases.map((phrase) => (
            <li key={phrase.id}>
              <PhraseCard phrase={phrase} />
            </li>
          ))}
        </ul>
      ) : (
        <div>
          <p>
            No phrases found for <i>"{query}"</i>
          </p>
          <button
            type="button"
            className={styles.clearFilters}
            onClick={() => clearFilters()}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
};
