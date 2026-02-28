"use client";
import { useState, useEffect } from "react";
import { usePomodoroStore } from "@/app/store/usePomodoroStore";
import { useThemeStore, THEMES } from "@/app/store/useThemeStore";
import styles from "./Sidebar.module.css";

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { running, isBreak } = usePomodoroStore();
  const { activeId, setTheme } = useThemeStore();

  // Apply saved theme on mount
  useEffect(() => {
    const theme = THEMES.find((t) => t.id === activeId);
    if (theme) {
      document.documentElement.style.setProperty("--accent", theme.accent);
      document.documentElement.style.setProperty("--accent-dim", theme.accentDim);
      document.documentElement.style.setProperty("--accent-glow", theme.accentGlow);
    }
  }, [activeId]);

  const pomoDotColor = running ? (isBreak ? "#f59e0b" : "var(--accent)") : "#2a2a2a";
  const pomoText = running ? (isBreak ? "On break" : "In focus") : "Timer idle";

  return (
    <aside className={[styles.sidebar, collapsed ? styles.collapsed : ""].join(" ")}>
      <div className={styles.logo}>
        <div className={styles.logoMark} onClick={() => setCollapsed((c) => !c)} title="Toggle sidebar">
          CT
        </div>
        <span className={styles.logoName}>CTRL</span>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionLabel}>Workspaces</div>
        <div className={`${styles.navItem} ${styles.active}`}>
          Base Camp
          <div className={styles.dot} />
        </div>
        <div className={styles.navItem} style={{ opacity: 0.3, cursor: "not-allowed" }}>
          Deep Work
          <div className={styles.dot} />
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.section}>
        <div className={styles.sectionLabel}>Widgets</div>
        {["Clock", "Pomodoro", "Tasks", "Notes", "Habits", "Quote", "Quick Links", "Countdown", "Ambient"].map((w) => (
          <div key={w} className={`${styles.navItem} ${styles.active}`}>{w}</div>
        ))}
      </div>

      <div className={styles.bottom}>
        <div>
          <div className={styles.themeSection}>THEME</div>
          <div className={styles.themePicker}>
            {THEMES.map((t) => (
              <div
                key={t.id}
                className={[styles.themeDot, activeId === t.id ? styles.activeTheme : ""].join(" ")}
                style={{ background: t.accent }}
                onClick={() => setTheme(t.id)}
                title={t.label}
              />
            ))}
          </div>
        </div>

        <div className={styles.statusBar}>
          <div className={styles.statusLabel}>SYSTEM STATUS</div>
          <div className={styles.statusRow}>
            <div className={styles.statusDot} style={{ background: "var(--accent)" }} />
            <span className={styles.statusText}>Focus active</span>
          </div>
          <div className={styles.statusRow}>
            <div className={styles.statusDot} style={{ background: pomoDotColor }} />
            <span className={styles.statusText}>{pomoText}</span>
          </div>
          <div className={styles.statusRow}>
            <div className={styles.statusDot} style={{ background: "var(--accent)" }} />
            <span className={styles.statusText}>Local storage</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
