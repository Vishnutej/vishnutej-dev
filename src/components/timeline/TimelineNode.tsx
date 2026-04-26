"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Star, Code2 } from "lucide-react";
import type { TimelineEvent, TimelineEventType } from "@/lib/types";
import { cn } from "@/lib/utils";

const iconMap: Record<TimelineEventType, React.ReactNode> = {
  work:          <Briefcase size={14} />,
  education:     <GraduationCap size={14} />,
  certification: <Award size={14} />,
  achievement:   <Star size={14} />,
  project:       <Code2 size={14} />,
};

const colorMap: Record<TimelineEventType, string> = {
  work:          "bg-blue-100 text-[var(--clr-accent)] ring-blue-200 dark:bg-blue-950/50 dark:ring-blue-900",
  education:     "bg-purple-100 text-purple-600 ring-purple-200 dark:bg-purple-950/50 dark:ring-purple-900",
  certification: "bg-amber-100 text-amber-600 ring-amber-200 dark:bg-amber-950/50 dark:ring-amber-900",
  achievement:   "bg-emerald-100 text-emerald-600 ring-emerald-200 dark:bg-emerald-950/50 dark:ring-emerald-900",
  project:       "bg-indigo-100 text-indigo-600 ring-indigo-200 dark:bg-indigo-950/50 dark:ring-indigo-900",
};

interface TimelineNodeProps {
  event: TimelineEvent;
  isExpanded: boolean;
  onClick: () => void;
}

export function TimelineNode({ event, isExpanded, onClick }: TimelineNodeProps) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={`${isExpanded ? "Collapse" : "Expand"} ${event.title} at ${event.organization}`}
      aria-expanded={isExpanded}
      className={cn(
        "relative z-10 w-9 h-9 rounded-full flex items-center justify-center ring-2 transition-shadow focus-visible:outline-none focus-visible:ring-[var(--clr-accent)] focus-visible:ring-offset-2",
        colorMap[event.type],
        isExpanded && "shadow-lg"
      )}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {iconMap[event.type]}
      {isExpanded && (
        <motion.span
          className="absolute inset-0 rounded-full ring-4 ring-[var(--clr-accent)]/20"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1.4, opacity: 0 }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
      )}
    </motion.button>
  );
}
