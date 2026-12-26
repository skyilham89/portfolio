"use client";

import { useEffect, useState } from "react";

const SHOW_MS = 2000;
const LEAVE_MS = 220; // matches word-out in globals.css

// Steps through the words and starts again. The first word is the one screen
// readers hear, and the one that stays when reduced motion is on.
export default function RotatingWord({ words, paused }: { words: string[]; paused: boolean }) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (leaving) {
      const timer = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setLeaving(false);
      }, LEAVE_MS);
      return () => clearTimeout(timer);
    }
    if (paused) return;

    const timer = setInterval(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setLeaving(true);
    }, SHOW_MS);
    return () => clearInterval(timer);
  }, [index, leaving, paused, words.length]);

  return (
    <>
      <span className="sr-only">{words[0]}.</span>
      <span
        key={index}
        aria-hidden="true"
        className={`headline-mark ${leaving ? "word-out" : "word-in"}`}
      >
        {words[index]}.
      </span>
    </>
  );
}
