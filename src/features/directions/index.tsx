import { useState } from "react";
import { buildDirectionsRequest } from "./buildDirectionsRequest";
import { directionReplies, directionGlossary } from "./data";
import { Link } from "react-router";
import { ShowButton } from "../../components/ShowButton";
import styles from "./Directions.module.css";
import { VariableText } from "../../components/VariableText";
import type { Translation } from "../../types";

type DirectionsProps = { replies?: readonly Translation[] };

export const Directions = ({ replies = directionReplies }: DirectionsProps) => {
  const [destination, setDestination] = useState("");
  const request = buildDirectionsRequest(destination);
  return (
    <>
      <h1>Directions</h1>

      <label htmlFor="destination" className={styles.label}>
        Where are you going?
      </label>
      <p id="destination-hint" className={styles.hint}>
        Paste an address or type the name of a place.
      </p>
      <textarea
        id="destination"
        rows={2}
        aria-describedby="destination-hint"
        className={styles.field}
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <div className={styles.request}>
        {request ? (
          <>
            <p lang="pt-BR" className={styles.question}>
              {request.pt}
            </p>
            <p className={styles.translation}>{request.en}</p>
            <ShowButton text={request.pt} translation={request.en} />
          </>
        ) : (
          <p className={styles.empty}>
            Your question in Portuguese will show up here.
          </p>
        )}
      </div>

      <h2>What they might answer</h2>
      <ul className={styles.list}>
        {replies.map((reply) => (
          <li key={reply.pt} className={styles.reply}>
            <p lang="pt-BR" className={styles.pt}>
              <VariableText text={reply.pt} />
            </p>
            <p className={styles.en}>
              <VariableText text={reply.en} />
            </p>
          </li>
        ))}
      </ul>

      <h2>Words to listen for</h2>
      <ul className={styles.list}>
        {directionGlossary.map((group) => (
          <li key={group.id}>
            <details>
              <summary className={styles.summary}>
                <h3 className={styles.groupTitle}>{group.title}</h3>
              </summary>
              <ul className={styles.wordList}>
                {group.words.map((word) => (
                  <li key={word.pt}>
                    <span lang="pt-BR" className={styles.pt}>
                      {word.pt}
                    </span>{" "}
                    - <span className={styles.en}>{word.en}</span>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ul>

      <Link to="/phrases?situation=directions" className={styles.moreLink}>
        More phrases for directions
      </Link>
    </>
  );
};
