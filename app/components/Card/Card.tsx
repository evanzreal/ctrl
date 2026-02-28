"use client";
import type { ReactNode } from "react";
import styles from "./Card.module.css";

interface CardProps {
  label: string;
  accentCard?: boolean;
  actions?: ReactNode;
  children: ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export function Card({ label, accentCard, actions, children, style, className }: CardProps) {
  return (
    <div
      className={[styles.card, accentCard ? styles.accentCard : "", className ?? ""].join(" ")}
      style={style}
    >
      <div className={`${styles.header} drag-handle`} style={{ cursor: "grab" }}>
        <div className={styles.label}>{label}</div>
        {actions && <div className={styles.actions} onClick={(e) => e.stopPropagation()}>{actions}</div>}
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}

export { styles as cardStyles };
