"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LayoutGroup } from "framer-motion";
import { TimelineNode } from "./TimelineNode";
import { TimelineCard } from "./TimelineCard";
import type { TimelineEvent } from "@/lib/types";

interface TimelineRootProps {
  events: TimelineEvent[];
}

export function TimelineRoot({ events }: TimelineRootProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Reset expanded card when the event list changes (tab switch)
  useEffect(() => {
    setExpandedId(null);
  }, [events]);

  const toggle = useCallback((id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  }, []);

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
  }, [events]);

  if (events.length === 0) {
    return (
      <p className="text-center text-[var(--clr-muted)] py-12">
        No events in this timeline yet.
      </p>
    );
  }

  return (
    <LayoutGroup>
      <div className="relative">
        {events.map((event, i) => {
          const isExpanded = expandedId === event.id;
          const side = i % 2 === 0 ? "right" : "left";

          return (
            <div key={event.id} className="relative">
              {/* Desktop: 3-column alternating layout */}
              <div className="hidden lg:grid lg:grid-cols-[1fr_56px_1fr] lg:gap-x-6 lg:items-start mb-8">
                <div className="flex justify-end">
                  {side === "left" && (
                    <TimelineCard
                      event={event}
                      isExpanded={isExpanded}
                      onToggle={() => toggle(event.id)}
                      side="left"
                    />
                  )}
                </div>

                <div className="flex flex-col items-center">
                  {i > 0 && <div className="w-px flex-1 min-h-[0.75rem] bg-[var(--clr-border)]" />}
                  <TimelineNode
                    event={event}
                    isExpanded={isExpanded}
                    onClick={() => toggle(event.id)}
                  />
                  {i < events.length - 1 && <div className="w-px flex-1 min-h-[0.75rem] bg-[var(--clr-border)]" />}
                </div>

                <div>
                  {side === "right" && (
                    <TimelineCard
                      event={event}
                      isExpanded={isExpanded}
                      onToggle={() => toggle(event.id)}
                      side="right"
                    />
                  )}
                </div>
              </div>

              {/* Mobile: 2-column (node | card) */}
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
