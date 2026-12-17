import { ShowButton } from "../../../../components/ShowButton";
import type { Phrase } from "../../types";
import styles from "./PhraseCard.module.css";

type PhraseCardProps = { phrase: Phrase };

export const PhraseCard = ({ phrase }: PhraseCardProps) => (
  <article className={styles.card}>
    <p lang="pt-BR" className={styles.pt}>
      {phrase.sentence.pt}
    </p>
    <ShowButton text={phrase.sentence.pt} translation={phrase.sentence.en} />
    <p className={styles.en}>{phrase.sentence.en}</p>
    {phrase.replies?.length ? (
      <details className={styles.answers}>
        <summary>What they might answer ({phrase.replies.length})</summary>
        <ul className={styles.repliesList}>
          {phrase.replies.map((reply) => (
            <li key={reply.pt} className={styles.replyItem}>
              <p lang="pt-BR" className={styles.pt}>
                {reply.pt}
              </p>

              <p className={styles.en}>{reply.en}</p>
            </li>
          ))}
        </ul>
      </details>
    ) : null}
  </article>
);
