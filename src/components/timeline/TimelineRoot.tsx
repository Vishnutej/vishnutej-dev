"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LayoutGroup } from "framer-motion";
import { TimelineNode } from "./TimelineNode";
import { TimelineCard } from "./TimelineCard";
import { TimelineTrack } from "./TimelineTrack";
import { timelineEvents } from "@/data/timeline";

// Most-recent first
const events = [...timelineEvents].sort(
  (a, b) => b.startDate.localeCompare(a.startDate)
);

export function TimelineRoot() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggle = useCallback((id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  }, []);

  // Keyboard navigation: arrows move focus, Enter/Space toggles
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const focused = document.activeElement;
      const idx = nodeRefs.current.findIndex((r) => r === focused);
      if (idx === -1) return;

      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        nodeRefs.current[Math.min(idx + 1, events.length - 1)]?.focus();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        nodeRefs.current[Math.max(idx - 1, 0)]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <LayoutGroup>
      <div className="relative">
        {events.map((event, i) => {
          const isExpanded = expandedId === event.id;
          // Desktop: odd indices go left, even go right
          const side = i % 2 === 0 ? "right" : "left";

          return (
            <div key={event.id} className="relative">
              {/* Desktop layout: 3-column grid */}
              <div className="hidden lg:grid lg:grid-cols-[1fr_64px_1fr] lg:gap-6 lg:items-start mb-10">
                {/* Left card slot */}
                <div className="flex justify-end pt-2">
                  {side === "left" && (
                    <div className="w-full max-w-sm">
                      <TimelineCard
                        event={event}
                        isExpanded={isExpanded}
                        onToggle={() => toggle(event.id)}
                        side="left"
                      />
                    </div>
                  )}
                </div>

                {/* Center: node + track */}
                <div className="flex flex-col items-center">
                  {/* Top connector */}
                  {i > 0 && (
                    <div className="w-px flex-1 min-h-[1rem] bg-[var(--clr-border)]" />
                  )}
                  <TimelineNode
                    event={event}
                    isExpanded={isExpanded}
                    onClick={() => toggle(event.id)}
                  />
                  {/* Bottom connector */}
                  {i < events.length - 1 && (
                    <div className="w-px flex-1 min-h-[1rem] bg-[var(--clr-border)]" />
                  )}
                </div>

                {/* Right card slot */}
                <div className="pt-2">
                  {side === "right" && (
                    <div className="w-full max-w-sm">
                      <TimelineCard
                        event={event}
                        isExpanded={isExpanded}
                        onToggle={() => toggle(event.id)}
                        side="right"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Mobile layout: 2-column (node | card) */}
              <div className="flex lg:hidden gap-4 mb-8">
                <div className="flex flex-col items-center flex-shrink-0">
                  <TimelineNode
                    event={event}
                    isExpanded={isExpanded}
                    onClick={() => toggle(event.id)}
                  />
                  {i < events.length - 1 && (
                    <div className="w-px flex-1 min-h-[2rem] mt-2 bg-[var(--clr-border)]" />
                  )}
                </div>
                <div className="flex-1 pb-2">
                  <TimelineCard
                    event={event}
                    isExpanded={isExpanded}
                    onToggle={() => toggle(event.id)}
                    side="right"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
