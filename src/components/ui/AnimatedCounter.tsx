"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface AnimatedCounterProps {
  value: string; // e.g. "9+" or "20+"
  label: string;
}

function parseLeading(str: string): { num: number; suffix: string } {
  const match = str.match(/^(\d+)(.*)$/);
  return { num: Number(match?.[1] ?? 0), suffix: match?.[2] ?? "" };
}

export function AnimatedCounter({ value, label }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const { num, suffix } = parseLeading(value);
  const [display, setDisplay] = useState(reduced ? num : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    const duration = 1200;
    const steps = 40;
    const increment = num / steps;
    let current = 0;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), num);
      setDisplay(current);
      if (step >= steps) clearInterval(interval);
    }, duration / steps);
    return () => clearInterval(interval);
  }, [inView, reduced, num]);

  return (
    <div ref={ref} className="bg-[var(--clr-surface)] px-8 py-8 text-center">
      <p
        className="text-4xl font-extrabold text-[var(--clr-accent)]"
        style={{ fontFamily: "var(--font-display-var)" }}
      >
        {display}{suffix}
      </p>
      <p className="mt-1 text-sm text-[var(--clr-muted)]">{label}</p>
    </div>
  );
}
