import { TipCard } from "./components/TipCard";
import { cultureTips } from "./data";
import { groupTipsByCategory } from "./groupTipsByCategory";
import type { CultureTip } from "./types";
import styles from "./Culture.module.css";

type CultureProps = { tips?: readonly CultureTip[] };

export const Culture = ({ tips = cultureTips }: CultureProps) => {
  const groupedTips = groupTipsByCategory(tips);

  return (
    <>
      <h1>Culture tips</h1>
      {groupedTips.map(({ category, label, tips: categoryTips }) => {
        return (
          <section key={category} aria-labelledby={`tips-${category}`}>
            <details open={category === "safety"}>
              <summary className={styles.summary}>
                <h2 id={`tips-${category}`} className={styles.categoryTitle}>
                  {label} ({categoryTips.length})
                </h2>
              </summary>
              <ul role="list" className={styles.tipList}>
                {categoryTips.map((tip) => (
                  <li key={tip.id}>
                    <TipCard tip={tip} />
                  </li>
                ))}
              </ul>
            </details>
          </section>
        );
      })}
    </>
  );
};
