import { useEffect, useState } from "react";

export const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export function useTypewriter(words, typingMs = 85, deletingMs = 50, pauseMs = 1200) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const full = text === word;
    const empty = text.length === 0;
    let timeout = deleting ? deletingMs : typingMs;
    if (!deleting && full) timeout = pauseMs;

    const timer = setTimeout(() => {
      if (!deleting) {
        if (!full) setText(word.slice(0, text.length + 1));
        else setDeleting(true);
      } else if (!empty) {
        setText(word.slice(0, text.length - 1));
      } else {
        setDeleting(false);
        setIndex((v) => v + 1);
      }
    }, timeout);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words, typingMs, deletingMs, pauseMs]);

  return text;
}
