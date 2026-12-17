"use client";

import { useState, useEffect, useRef } from "react";

const PHRASES = [
  "Weeks of review, done in minutes.",
  "Reviewers evaluate — not search.",
  "Findings manual review misses.",
  "Nothing cleared silently.",
  "Same assessment, every run.",
  "An audit trail from day one.",
];

const TYPE_SPEED = 55;
const DELETE_SPEED = 30;
const PAUSE_AFTER_TYPE = 2200;
const PAUSE_AFTER_DELETE = 400;

export default function TypeWriter() {
  const [text, setText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    const phrase = PHRASES[phraseIdx];

    if (!isDeleting && text === phrase) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), PAUSE_AFTER_TYPE);
    } else if (isDeleting && text === "") {
      timeoutRef.current = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIdx((phraseIdx + 1) % PHRASES.length);
      }, PAUSE_AFTER_DELETE);
    } else {
      const speed = isDeleting ? DELETE_SPEED : TYPE_SPEED;
      timeoutRef.current = setTimeout(() => {
        setText(isDeleting ? phrase.slice(0, text.length - 1) : phrase.slice(0, text.length + 1));
      }, speed);
    }

    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [text, isDeleting, phraseIdx]);

  return (
    <span className="typewriter">
      {text}
      <span className="cursor" aria-hidden="true" />
    </span>
  );
}
