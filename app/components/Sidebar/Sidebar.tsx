"use client";
import { useState, useEffect } from "react";
import { usePomodoroStore } from "@/app/store/usePomodoroStore";
import { useThemeStore, THEMES } from "@/app/store/useThemeStore";
import { useWorkspaceStore, WORKSPACES } from "@/app/store/useWorkspaceStore";
import styles from "./Sidebar.module.css";

const ALL_WIDGETS = ["Clock", "Pomodoro", "Tasks", "Notes", "Habits", "Quote", "Quick Links", "Countdown", "Ambient"];
const WIDGET_IDS   = ["clock", "pomodoro", "tasks", "notes", "habits", "quote", "quicklinks", "countdown", "ambient"];

export function Sidebar() {
  const [widgetsOpen, setWidgetsOpen] = useState(false);
  const { running, isBreak } = usePomodoroStore();
  const { activeId: themeId, colorMode, setTheme, toggleColorMode } = useThemeStore();
  const { activeId: wsId, sidebarHidden, setWorkspace, toggleSidebar } = useWorkspaceStore();

  const activeWs = WORKSPACES.find((w) => w.id === wsId)!;
  const visibleSet = activeWs.visibleWidgets ? new Set(activeWs.visibleWidgets) : null;

  // Restore theme + color mode on mount
  useEffect(() => {
    document.documentElement.setAttribute("data-mode", colorMode);
    const theme = THEMES.find((t) => t.id === themeId);
    if (theme) {
      const v = theme[colorMode];
      document.documentElement.style.setProperty("--accent",      v.accent);
      document.documentElement.style.setProperty("--accent-dim",  v.accentDim);
      document.documentElement.style.setProperty("--accent-glow", v.accentGlow);
    }
  }, [themeId, colorMode]);

  const pomoDotColor = running ? (isBreak ? "#f59e0b" : "var(--accent)") : "#2a2a2a";
  const pomoText = running ? (isBreak ? "On break" : "In focus") : "Timer idle";

  return (
    <aside className={[styles.sidebar, sidebarHidden ? styles.hidden : ""].join(" ")}>
      <div className={styles.logo}>
        <div className={styles.logoMark} title="CTRL">CT</div>
        <span className={styles.logoName}>CTRL</span>
        <button className={styles.collapseBtn} onClick={toggleSidebar} title="Esconder sidebar">‹</button>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionLabel}>Workspaces</div>
        {WORKSPACES.map((ws) => (
          <div
            key={ws.id}
            className={[styles.navItem, wsId === ws.id ? styles.active : ""].join(" ")}
            onClick={() => setWorkspace(ws.id)}
          >
            {ws.name}
            <div className={styles.dot} />
          </div>
        ))}
      </div>

      <div className={styles.divider} />

      <div className={styles.section}>
        <div
          className={styles.accordionHeader}
          onClick={() => setWidgetsOpen((o) => !o)}
        >
          <span className={styles.sectionLabel} style={{ margin: 0 }}>Widgets</span>
          <span className={[styles.chevron, widgetsOpen ? styles.chevronOpen : ""].join(" ")}>›</span>
        </div>
        {widgetsOpen && (
          <div className={styles.widgetList}>
            {ALL_WIDGETS.map((w, i) => {
              const isActive = visibleSet ? visibleSet.has(WIDGET_IDS[i]) : true;
              return (
                <div
                  key={w}
                  className={[styles.navItem, isActive ? styles.active : styles.inactive].join(" ")}
                >
                  {w}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className={styles.bottom}>
        <div>
          <div className={styles.themeSection}>THEME</div>
          <div className={styles.themeRow}>
            <div className={styles.themePicker}>
              {THEMES.map((t) => (
                <div
                  key={t.id}
                  className={[styles.themeDot, themeId === t.id ? styles.activeTheme : ""].join(" ")}
                  style={{ background: t[colorMode].accent }}
                  onClick={() => setTheme(t.id)}
                  title={t.label}
                />
              ))}
            </div>
            <button
              className={styles.modeToggle}
              onClick={toggleColorMode}
              title={colorMode === "dark" ? "Mudar para light mode" : "Mudar para dark mode"}
            >
              {colorMode === "dark" ? "☀" : "●"}
            </button>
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
