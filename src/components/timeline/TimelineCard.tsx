"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { TimelineEvent } from "@/lib/types";
import { formatDateRange } from "@/lib/utils";
import { cn } from "@/lib/utils";

/* ── Org logo with initials fallback ───────────────────────────── */
function OrgLogo({ url, name }: { url: string; name: string }) {
  const [errored, setErrored] = useState(false);
  const initials = name
    .split(" ")
    .map((w) => w[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="w-9 h-9 rounded-lg border border-[var(--clr-border)] bg-white dark:bg-[var(--clr-surface-up)] flex items-center justify-center flex-shrink-0 overflow-hidden p-1">
      {errored ? (
        <span className="text-xs font-bold text-[var(--clr-muted)]">{initials}</span>
      ) : (
        <img
          src={url}
          alt={`${name} logo`}
          className="w-full h-full object-contain"
          onError={() => setErrored(true)}
        />
      )}
    </div>
  );
}

/* ── Initials badge (when no logoUrl is provided) ──────────────── */
function InitialsBadge({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="w-9 h-9 rounded-lg border border-[var(--clr-border)] bg-[var(--clr-surface-up)] flex items-center justify-center flex-shrink-0">
      <span className="text-xs font-bold text-[var(--clr-muted)]">{initials}</span>
    </div>
  );
}

/* ── Expand/collapse chevron ────────────────────────────────────── */
function Chevron({ isExpanded }: { isExpanded: boolean }) {
  return (
    <motion.span
      className="flex-shrink-0 text-[var(--clr-muted)]"
      animate={{ rotate: isExpanded ? 180 : 0 }}
      transition={{ duration: 0.2 }}
    >
      <ChevronDown size={15} />
    </motion.span>
  );
}

/* ── Main card ─────────────────────────────────────────────────── */
interface TimelineCardProps {
  event: TimelineEvent;
  isExpanded: boolean;
  onToggle: () => void;
  side: "left" | "right";
}

export function TimelineCard({ event, isExpanded, onToggle, side }: TimelineCardProps) {
  const dateStr = formatDateRange(event.startDate, event.endDate, event.isCurrent);

  const logo = event.logoUrl ? (
    <OrgLogo url={event.logoUrl} name={event.organization} />
  ) : (
    <InitialsBadge name={event.organization} />
  );

  const isLeft = side === "left";

  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--clr-border)] bg-[var(--clr-surface)] overflow-hidden",
        "hover:border-[var(--clr-accent)]/30 hover:shadow-md transition-shadow duration-300"
      )}
    >
      {/* ── Header (always visible) ─────────────────────────────── */}
      <button
        onClick={onToggle}
        className="w-full px-4 py-4 flex items-center gap-3 group"
        aria-expanded={isExpanded}
      >
        {/* Outer-edge elements: chevron left for left-cards, logo left for right-cards */}
        {isLeft ? <Chevron isExpanded={isExpanded} /> : logo}

        {/* Text */}
        <div className={cn("flex-1 min-w-0", isLeft ? "text-right" : "text-left")}>
          <div className={cn("flex items-center gap-1.5 mb-1", isLeft ? "justify-end" : "justify-start")}>
            <span className="text-xs font-medium text-[var(--clr-muted)] font-mono">
              {dateStr}
            </span>
            {event.isCurrent && (
              <>
                <span className="w-1 h-1 rounded-full bg-[var(--clr-border)]" />
                <span className="inline-flex items-center gap-1 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">Current</span>
                </span>
              </>
            )}
          </div>
          <h3
            className="text-sm font-semibold text-[var(--clr-text)] leading-snug"
            style={{ fontFamily: "var(--font-display-var)" }}
          >
            {event.title}
          </h3>
          <p className="text-xs text-[var(--clr-muted)] mt-0.5">
            {event.organization}
            {event.location && ` · ${event.location}`}
          </p>
        </div>

        {/* Inner-edge elements: logo right for left-cards, chevron right for right-cards */}
        {isLeft ? logo : <Chevron isExpanded={isExpanded} />}
      </button>

      {/* ── Expanded content ────────────────────────────────────── */}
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
            <div className={cn("px-4 pb-4 space-y-3", isLeft ? "text-right" : "text-left")}>
              <div className="h-px bg-[var(--clr-border)]" />

              <p className="text-sm text-[var(--clr-muted)] leading-relaxed">
                {event.description}
              </p>

              {event.highlights && event.highlights.length > 0 && (
                <ul className={cn("space-y-1.5 flex flex-col", isLeft ? "items-end" : "items-start")}>
                  {event.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[var(--clr-muted)]">
                      {!isLeft && (
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--clr-accent)] flex-shrink-0" />
                      )}
                      <span>{h}</span>
                      {isLeft && (
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--clr-accent)] flex-shrink-0" />
                      )}
                    </li>
                  ))}
                </ul>
              )}

              {event.skills && event.skills.length > 0 && (
                <div className={cn("flex flex-wrap gap-1.5", isLeft ? "justify-end" : "justify-start")}>
                  {event.skills.map((s) => (
                    <Badge key={s} variant="accent">{s}</Badge>
                  ))}
                </div>
              )}

              {event.organizationUrl && (
                <div className={isLeft ? "text-right" : "text-left"}>
                  <a
                    href={event.organizationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[var(--clr-accent)] hover:underline"
                  >
                    Visit {event.organization} <ExternalLink size={11} />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
