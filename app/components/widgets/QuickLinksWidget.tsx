"use client";
import { useState } from "react";
import { useQuickLinksStore } from "@/app/store/useQuickLinksStore";
import { Card, cardStyles } from "@/app/components/Card/Card";
import styles from "./widgets.module.css";

function getFaviconUrl(url: string) {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=16`;
  } catch {
    return null;
  }
}

export function QuickLinksWidget() {
  const { links, add, remove } = useQuickLinksStore();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  const handleAdd = () => {
    if (!name.trim() || !url.trim()) return;
    add(name.trim(), url.trim());
    setName("");
    setUrl("");
    setAdding(false);
  };

  return (
    <Card
      label="Quick Links"
      actions={
        <button className={cardStyles.btn} onClick={() => setAdding((a) => !a)}>
          {adding ? "CANCEL" : "+ ADD"}
        </button>
      }
    >
      {adding && (
        <div className={styles.qlAddForm}>
          <input
            className={styles.taskInput}
            placeholder="// name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />
          <input
            className={styles.taskInput}
            placeholder="// url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            style={{ marginTop: 4 }}
          />
          <button className={styles.qlSaveBtn} onClick={handleAdd}>SAVE</button>
        </div>
      )}

      <div className={styles.qlList}>
        {links.length === 0 ? (
          <div className={styles.emptyTasks}>// no links yet</div>
        ) : (
          links.map((link) => (
            <div key={link.id} className={styles.qlItem}>
              <a href={link.url} target="_blank" rel="noopener noreferrer" className={styles.qlLink}>
                {getFaviconUrl(link.url) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={getFaviconUrl(link.url)!} alt="" className={styles.qlFavicon} />
                )}
                <span>{link.name}</span>
              </a>
              <button className={styles.taskDel} onClick={() => remove(link.id)}>×</button>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
