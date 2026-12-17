import { useState, useRef, useId, useEffect } from "react";
import { useWakeLock } from "../../hooks/useWakeLock";
import styles from "./ShowButton.module.css";

type ShowButtonProps = { text: string; translation?: string };

export const ShowButton = ({ text, translation }: ShowButtonProps) => {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useWakeLock(open);

  useEffect(() => {
    if (open) {
      dialogRef.current?.showModal();
    }
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={`Show: ${text}`}
        className={styles.showButton}
        onClick={() => setOpen(true)}
      >
        Show
      </button>
      {open && (
        <dialog
          ref={dialogRef}
          aria-labelledby={titleId}
          onClose={() => setOpen(false)}
          className={styles.dialog}
        >
          <p id={titleId} lang="pt-BR" className={styles.pt}>
            {text}
          </p>
          {translation && <p className={styles.en}>{translation}</p>}

          <button
            type="button"
            aria-label="Close"
            className={styles.closeButton}
            onClick={() => setOpen(false)}
          >
            X
          </button>
        </dialog>
      )}
    </>
  );
};
