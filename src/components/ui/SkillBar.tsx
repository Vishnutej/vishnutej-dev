"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Skill } from "@/lib/types";

const levelLabel: Record<number, string> = {
  1: "Beginner",
  2: "Familiar",
  3: "Proficient",
  4: "Advanced",
  5: "Expert",
};

export function SkillBar({ skill }: { skill: Skill }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const pct = (skill.level / 5) * 100;

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-[var(--clr-text)]">{skill.name}</span>
        <span className="text-xs text-[var(--clr-muted)]">
          {levelLabel[skill.level]}
          {skill.yearsOfExperience ? ` · ${skill.yearsOfExperience}y` : ""}
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-[var(--clr-border)] overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-[var(--clr-accent)]"
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : {}}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }
          }
        />
      </div>
    </div>
  );
}
