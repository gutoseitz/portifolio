import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../utils/media";

const TypedText = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(words[0].length);
  const word = words[index];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const finished = length >= word.length;
    const timer = setTimeout(
      () => {
        if (finished) setIndex((index + 1) % words.length);
        setLength(finished ? 1 : length + 1);
      },
      finished ? 1600 : 70,
    );
    return () => clearTimeout(timer);
  }, [index, length, word, words.length]);

  return (
    <p className="text-accent font-mono">
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">{word.slice(0, length)}_</span>
    </p>
  );
};

export default TypedText;
