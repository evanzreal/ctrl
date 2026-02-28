"use client";
import { useState } from "react";
import { Card, cardStyles } from "@/app/components/Card/Card";
import styles from "./widgets.module.css";

const QUOTES = [
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "Do the hard thing first. Everything else is noise.", author: "Unknown" },
  { text: "Focus is a matter of deciding what things you're not going to do.", author: "John Carmack" },
  { text: "The man who moves a mountain begins by carrying small stones.", author: "Confucius" },
  { text: "It's not that I'm so smart, it's just that I stay with problems longer.", author: "Albert Einstein" },
  { text: "You are what you repeatedly do.", author: "Aristotle" },
  { text: "The impediment to action advances action. What stands in the way becomes the way.", author: "Marcus Aurelius" },
  { text: "Amateurs sit and wait for inspiration. The rest of us just get up and go to work.", author: "Stephen King" },
  { text: "Clarity about what matters provides clarity about what does not.", author: "Cal Newport" },
  { text: "The quality of your attention determines the quality of your work.", author: "Unknown" },
  { text: "Don't count the days, make the days count.", author: "Muhammad Ali" },
  { text: "If you don't prioritize your life, someone else will.", author: "Greg McKeown" },
];

export function QuoteWidget() {
  const [idx, setIdx] = useState(0);
  const q = QUOTES[idx % QUOTES.length];

  return (
    <Card
      label="Quote"
      actions={
        <button className={cardStyles.btn} onClick={() => setIdx((i) => (i + 1) % QUOTES.length)}>
          NEXT
        </button>
      }
    >
      <div className={styles.quoteText}>&ldquo;{q.text}&rdquo;</div>
      <div className={styles.quoteAuthor}>— {q.author}</div>
    </Card>
  );
}
