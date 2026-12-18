import { Fragment } from "react";
import { splitVariableText } from "../../utils/text";
import styles from "./VariableText.module.css";

type VariableTextProps = { text: string };

export const VariableText = ({ text }: VariableTextProps) => (
  <>
    {splitVariableText(text).map(({ text: textPart, varies }, index) => (
      <Fragment key={index}>
        {varies ? <b className={styles.variable}>{textPart}</b> : textPart}
      </Fragment>
    ))}
  </>
);
