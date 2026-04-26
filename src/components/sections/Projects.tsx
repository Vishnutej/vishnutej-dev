"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";
import type { ProjectType } from "@/lib/types";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectType;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "work", label: "Work" },
  { id: "open-source", label: "Open Source" },
  { id: "side-project", label: "Side Projects" },
];

export function Projects() {
  const [active, setActive] = useState<Filter>("all");
  const featured = projects.find((p) => p.featured);
  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => p.type === active);

  return (
    <section id="projects" className="py-24 px-6 bg-[var(--clr-bg)]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Projects"
          title="Things I've built"
          description="A selection of work projects, open-source tools, and side experiments."
          className="mb-10"
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={cn(
                "px-4 py-1.5 text-sm rounded-full border transition-colors",
                active === f.id
                  ? "bg-[var(--clr-accent)] text-white border-[var(--clr-accent)]"
                  : "border-[var(--clr-border)] text-[var(--clr-muted)] hover:border-[var(--clr-accent)]/40 hover:text-[var(--clr-text)]"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={project.featured && active === "all"}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-[var(--clr-muted)] py-12">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
