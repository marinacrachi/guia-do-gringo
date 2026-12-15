import { SpeakButton } from "../../../../components/SpeakButton";
import type { CultureTip } from "../../types";
import styles from "./TipCard.module.css";

type TipCardProps = { tip: CultureTip };

export const TipCard = ({ tip }: TipCardProps) => {
  const tipVocabulary = tip.vocabulary || [];
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{tip.title}</h3>
      <p className={styles.text}>{tip.tip}</p>

      {tipVocabulary.length > 0 && (
        <>
          <hr className={styles.divider} />
          <h4 className={styles.vocabularyTitle}>Vocabulary</h4>
          <ul role="list" className={styles.vocabularyList}>
            {tipVocabulary.map((voc) => (
              <li key={voc.pt} className={styles.vocabularyItem}>
                <span>
                  <span lang="pt-BR" className={styles.pt}>
                    {voc.pt}
                  </span>{" "}
                  - <span className={styles.en}>{voc.en}</span>
                </span>
                <SpeakButton text={voc.pt} />
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
};
