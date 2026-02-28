"use client";
import { useNotesStore } from "@/app/store/useNotesStore";
import { Card, cardStyles } from "@/app/components/Card/Card";
import styles from "./widgets.module.css";

export function NotesWidget() {
  const { content, setContent, clear } = useNotesStore();

  const handleClear = () => {
    if (!content || confirm("Clear all notes?")) clear();
  };

  return (
    <Card
      label="Notes"
      actions={<button className={cardStyles.btn} onClick={handleClear}>CLEAR</button>}
    >
      <textarea
        className={styles.notesTextarea}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="// stream of consciousness..."
      />
      <div className={styles.notesFooter}>
        <span className={styles.notesCount}>{content.length} char{content.length !== 1 ? "s" : ""}</span>
      </div>
    </Card>
  );
}
