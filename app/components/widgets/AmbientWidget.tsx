"use client";
import { useState, useEffect, useRef } from "react";
import { Card } from "@/app/components/Card/Card";
import styles from "./widgets.module.css";

interface Sound {
  id: string;
  label: string;
  emoji: string;
  // Free ambient sounds from freesound.org / pixabay — use direct mp3 URLs
  url: string;
}

const SOUNDS: Sound[] = [
  { id: "rain",       label: "Rain",        emoji: "🌧",  url: "https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a73467.mp3" },
  { id: "forest",     label: "Forest",      emoji: "🌲",  url: "https://cdn.pixabay.com/audio/2021/09/06/audio_6d0af61e36.mp3" },
  { id: "whitenoise", label: "White Noise",  emoji: "📻",  url: "https://cdn.pixabay.com/audio/2022/01/18/audio_d0c6ff1c24.mp3" },
  { id: "lofi",       label: "Lo-fi",       emoji: "🎵",  url: "https://cdn.pixabay.com/audio/2024/02/28/audio_be50f40e52.mp3" },
];

export function AmbientWidget() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (activeId) {
      const sound = SOUNDS.find((s) => s.id === activeId)!;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      const audio = new Audio(sound.url);
      audio.loop = true;
      audio.volume = volume;
      audio.play().catch(() => {}); // autoplay may be blocked
      audioRef.current = audio;
    } else {
      audioRef.current?.pause();
      audioRef.current = null;
    }
    return () => {
      audioRef.current?.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const toggle = (id: string) => setActiveId((cur) => (cur === id ? null : id));

  return (
    <Card label="Ambient">
      <div className={styles.ambientGrid}>
        {SOUNDS.map((s) => (
          <button
            key={s.id}
            className={`${styles.ambientBtn} ${activeId === s.id ? styles.ambientActive : ""}`}
            onClick={() => toggle(s.id)}
          >
            <span className={styles.ambientEmoji}>{s.emoji}</span>
            <span className={styles.ambientLabel}>{s.label}</span>
            {activeId === s.id && <span className={styles.ambientPlaying}>▶</span>}
          </button>
        ))}
      </div>

      <div className={styles.ambientVolume}>
        <span className={styles.volLabel}>VOL</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className={styles.volSlider}
        />
        <span className={styles.volValue}>{Math.round(volume * 100)}</span>
      </div>
    </Card>
  );
}
