"use client";

import { useEffect, useRef, useState } from "react";

export function StatCounter({
  value,
  suffix = "",
  label,
  active = true,
}: {
  value: string;
  suffix?: string;
  label: string;
  active?: boolean;
}) {
  const target = Number(value);
  const isNumeric = !Number.isNaN(target);
  const [display, setDisplay] = useState(isNumeric ? 0 : value);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isNumeric || !active || startedRef.current) return;
    startedRef.current = true;

    const duration = 900;
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isNumeric, active, target]);

  return (
    <div>
      <div className="font-mono text-3xl font-semibold text-foreground sm:text-4xl">
        {display}
        {suffix}
      </div>
      <div className="mt-1 text-xs text-muted">{label}</div>
    </div>
  );
}
