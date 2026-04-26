"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { TimelineEvent } from "@/lib/types";
import { formatDateRange } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface TimelineCardProps {
  event: TimelineEvent;
  isExpanded: boolean;
  onToggle: () => void;
  side: "left" | "right";
}

export function TimelineCard({ event, isExpanded, onToggle, side }: TimelineCardProps) {
  const dateStr = formatDateRange(event.startDate, event.endDate, event.isCurrent);

  return (
    <motion.div
      layout
      className={cn(
        "rounded-xl border border-[var(--clr-border)] bg-[var(--clr-surface)] overflow-hidden",
        "hover:border-[var(--clr-accent)]/30 hover:shadow-md transition-shadow duration-300",
        side === "left" ? "text-right" : "text-left"
      )}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Collapsed header — always visible */}
      <button
        onClick={onToggle}
        className="w-full p-5 flex items-start justify-between gap-3 group"
        aria-expanded={isExpanded}
      >
        <div className={cn("flex-1", side === "left" ? "text-right" : "text-left")}>
          {/* Date chip */}
          <span className="inline-block text-xs font-medium text-[var(--clr-muted)] font-[var(--font-mono-var)] mb-1.5">
            {dateStr}
            {event.isCurrent && (
              <span className="ml-2 inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-600 dark:text-emerald-400">Current</span>
              </span>
            )}
          </span>

          <h3
            className="text-base font-semibold text-[var(--clr-text)] leading-snug"
            style={{ fontFamily: "var(--font-display-var)" }}
          >
            {event.title}
          </h3>
          <p className="text-sm text-[var(--clr-muted)] mt-0.5">
            {event.organization}
            {event.location && ` · ${event.location}`}
          </p>
        </div>

        {/* Chevron */}
        <motion.span
          className="text-[var(--clr-muted)] flex-shrink-0 mt-1"
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>

      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className={cn("px-5 pb-5 space-y-4", side === "left" ? "text-right" : "text-left")}>
              <div className="h-px bg-[var(--clr-border)]" />

              <p className="text-sm text-[var(--clr-muted)] leading-relaxed">
                {event.description}
              </p>

              {event.highlights && event.highlights.length > 0 && (
                <ul className={cn("space-y-1.5", side === "left" ? "items-end" : "items-start", "flex flex-col")}>
                  {event.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[var(--clr-muted)]">
                      {side === "right" && (
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--clr-accent)] flex-shrink-0" />
                      )}
                      <span>{h}</span>
                      {side === "left" && (
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--clr-accent)] flex-shrink-0" />
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {event.skills && event.skills.length > 0 && (
                <div className={cn("flex flex-wrap gap-1.5", side === "left" ? "justify-end" : "justify-start")}>
                  {event.skills.map((s) => (
                    <Badge key={s} variant="accent">{s}</Badge>
                  ))}
                </div>
              )}

              {event.organizationUrl && (
                <a
                  href={event.organizationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[var(--clr-accent)] hover:underline"
                >
                  Visit {event.organization} <ExternalLink size={11} />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
