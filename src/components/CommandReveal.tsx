"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Phase = "idle" | "typing" | "enter" | "revealed";
type BadgeStage = "hidden" | "in" | "pressed" | "out";

const TYPE_SPEED_MS = 45;
const BADGE_IN_DELAY_MS = 0;
const BADGE_PRESS_DELAY_MS = 320;
const BADGE_OUT_DELAY_MS = 460;
const REVEAL_DELAY_MS = 680;

export function CommandReveal({
  path,
  children,
}: {
  path: string;
  children: ReactNode | ((revealed: boolean) => ReactNode);
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [typed, setTyped] = useState("");
  const [badgeStage, setBadgeStage] = useState<BadgeStage>("hidden");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase((p) => (p === "idle" ? "typing" : p));
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (phase !== "typing") return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(path.slice(0, i));
      if (i >= path.length) {
        clearInterval(id);
        setPhase("enter");
      }
    }, TYPE_SPEED_MS);
    return () => clearInterval(id);
  }, [phase, path]);

  useEffect(() => {
    if (phase !== "enter") return;
    const timers = [
      setTimeout(() => setBadgeStage("in"), BADGE_IN_DELAY_MS),
      setTimeout(() => setBadgeStage("pressed"), BADGE_PRESS_DELAY_MS),
      setTimeout(() => setBadgeStage("out"), BADGE_OUT_DELAY_MS),
      setTimeout(() => setPhase("revealed"), REVEAL_DELAY_MS),
    ];
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  const revealed = phase === "revealed";

  const badgeClass =
    badgeStage === "hidden"
      ? "scale-75 opacity-0"
      : badgeStage === "in"
        ? "scale-100 opacity-100 duration-200 ease-out"
        : badgeStage === "pressed"
          ? "scale-90 opacity-100 duration-100 ease-in"
          : "scale-100 opacity-0 duration-200 ease-out";

  return (
    <div ref={ref}>
      <p
        className={`flex flex-wrap items-center gap-2 font-mono text-muted transition-all duration-500 ease-out ${
          revealed ? "text-sm sm:text-base" : "text-2xl sm:text-3xl"
        }`}
      >
        <span>$</span>
        <span className="text-foreground">
          cd{" "}
          <span className="font-semibold text-accent">{typed}</span>
          {phase === "typing" && (
            <span className="cursor-blink ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.1em] bg-accent align-middle" />
          )}
        </span>
        {phase === "enter" && (
          <span
            aria-hidden
            className={`rounded border border-accent/40 bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-medium text-accent transition-all ${badgeClass}`}
          >
            ↵ enter
          </span>
        )}
      </p>

      <div
        className={`mt-4 transition-all duration-700 ease-out ${
          revealed
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        {typeof children === "function" ? children(revealed) : children}
      </div>
    </div>
  );
}
