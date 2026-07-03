"use client";

import { useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineRoot } from "@/components/timeline/TimelineRoot";
import { timelineEvents } from "@/data/timeline";
import { cn } from "@/lib/utils";

const sorted = [...timelineEvents].sort((a, b) =>
  b.startDate.localeCompare(a.startDate)
);

const careerEvents = sorted.filter((e) =>
  e.type === "work" || e.type === "project" || e.type === "achievement"
);

const educationEvents = sorted.filter((e) =>
  e.type === "education" || e.type === "certification"
);

const tabs = [
  { id: "career",    label: "Career",    icon: Briefcase,     events: careerEvents },
  { id: "education", label: "Education", icon: GraduationCap, events: educationEvents },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function Timeline() {
  const [active, setActive] = useState<TabId>("career");
  const current = tabs.find((t) => t.id === active)!;

  return (
    <section id="timeline" className="py-24 px-6 bg-[var(--clr-surface)]">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          label="Journey"
          title="My journey so far"
          description="Click any node to expand the details. Switch tabs to view career and education separately."
          className="mb-12"
        />

        {/* Tabs */}
        <div className="flex gap-2 mb-12 justify-center">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium border transition-colors",
                active === id
                  ? "bg-[var(--clr-accent)] text-white border-[var(--clr-accent)]"
                  : "border-[var(--clr-border)] text-[var(--clr-muted)] hover:text-[var(--clr-text)] hover:border-[var(--clr-accent)]/40"
              )}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        <TimelineRoot events={current.events} />
      </div>
    </section>
  );
}
