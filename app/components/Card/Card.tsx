"use client";
import { useContext, type ReactNode } from "react";
import styles from "./Card.module.css";
import { MinimizeContext } from "@/app/components/Grid/WidgetGrid";

interface CardProps {
  label: string;
  accentCard?: boolean;
  actions?: ReactNode;
  children: ReactNode;
  style?: React.CSSProperties;
  className?: string;
  isMinimized?: boolean;
  onToggleMinimize?: () => void;
}

export function Card({ label, accentCard, actions, children, style, className, isMinimized: isMinimizedProp, onToggleMinimize: onToggleProp }: CardProps) {
  const ctx = useContext(MinimizeContext);
  const isMinimized = isMinimizedProp ?? ctx?.isMinimized ?? false;
  const onToggleMinimize = onToggleProp ?? ctx?.onToggleMinimize;
  return (
    <div
      className={[styles.card, accentCard ? styles.accentCard : "", className ?? ""].join(" ")}
      style={style}
    >
      <div
        className={`${styles.header} drag-handle`}
        style={{ cursor: "grab" }}
        onClick={onToggleMinimize}
      >
        <div className={styles.label}>{label}</div>
        <div className={styles.headerRight}>
          {actions && <div className={styles.actions} onClick={(e) => e.stopPropagation()}>{actions}</div>}
          {onToggleMinimize && (
            <span className={[styles.collapseChevron, isMinimized ? styles.chevronDown : styles.chevronUp].join(" ")}>
              ⌃
            </span>
          )}
        </div>
      </div>
      {!isMinimized && <div className={styles.body}>{children}</div>}
    </div>
  );
}

export { styles as cardStyles };
