"use client";

import { useEffect, useState } from "react";

export function Typewriter({
  text,
  active,
  speed = 16,
  onDone,
  className,
}: {
  text: string;
  active: boolean;
  speed?: number;
  onDone?: () => void;
  className?: string;
}) {
  const [count, setCount] = useState(0);
  const done = count >= text.length;

  useEffect(() => {
    if (!active || done) return;
    const id = setInterval(() => {
      setCount((c) => {
        const next = c + 1;
        if (next >= text.length) clearInterval(id);
        return next;
      });
    }, speed);
    return () => clearInterval(id);
  }, [active, done, text, speed]);

  useEffect(() => {
    if (active && done) onDone?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, done]);

  return (
    <span className={className}>
      {text.slice(0, count)}
      {active && !done && (
        <span className="cursor-blink ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.1em] bg-accent align-middle" />
      )}
    </span>
  );
}
