import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export function useTypewriter(words: string[]): string {
  const prefersReduced = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(true);
  const [initialHold, setInitialHold] = useState(true);

  useEffect(() => {
    setWordIndex(0);
    setText(words[0] ?? '');
    setIsDeleting(true);
    setInitialHold(true);
  }, [words]);

  useEffect(() => {
    if (prefersReduced || words.length === 0) {
      setText(words[0] ?? '');
      return;
    }

    const currentWord = words[wordIndex % words.length];

    if (initialHold) {
      const holdTimer = window.setTimeout(() => setInitialHold(false), 2600);
      return () => window.clearTimeout(holdTimer);
    }

    if (!isDeleting) {
      if (text.length < currentWord.length) {
        const timer = window.setTimeout(() => {
          setText(currentWord.slice(0, text.length + 1));
        }, 58);
        return () => window.clearTimeout(timer);
      }
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), 1850);
      return () => window.clearTimeout(pauseTimer);
    }

    if (text.length > 0) {
      const timer = window.setTimeout(() => {
        setText(currentWord.slice(0, text.length - 1));
      }, 32);
      return () => window.clearTimeout(timer);
    }

    const nextTimer = window.setTimeout(() => {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 280);
    return () => window.clearTimeout(nextTimer);
  }, [words, wordIndex, text, isDeleting, initialHold, prefersReduced]);

  return text;
}
