import { SpeakButton } from "../../../../components/SpeakButton";
import type { Phrase } from "../../types";
import styles from "./PhraseCard.module.css";

type PhraseCardProps = { phrase: Phrase };

export const PhraseCard = ({ phrase }: PhraseCardProps) => (
  <article className={styles.card}>
    <div className={styles.ptRow}>
      <p lang="pt-BR" className={styles.pt}>
        {phrase.sentence.pt}
      </p>
      <SpeakButton text={phrase.sentence.pt} />
    </div>
    <p className={styles.en}>{phrase.sentence.en}</p>
    {phrase.replies?.length ? (
      <details className={styles.answers}>
        <summary>What they might answer ({phrase.replies.length})</summary>
        <ul className={styles.repliesList}>
          {phrase.replies.map((reply) => (
            <li key={reply.pt} className={styles.replyItem}>
              <div className={styles.ptRow}>
                <p lang="pt-BR" className={styles.pt}>
                  {reply.pt}
                </p>
                <SpeakButton text={reply.pt} />
              </div>

              <p className={styles.en}>{reply.en}</p>
            </li>
          ))}
        </ul>
      </details>
    ) : null}
  </article>
);
