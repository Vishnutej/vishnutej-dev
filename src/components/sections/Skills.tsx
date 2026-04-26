"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { Code2, Layers, Wrench, Cloud } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillBar } from "@/components/ui/SkillBar";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 size={16} />,
  Layers: <Layers size={16} />,
  Wrench: <Wrench size={16} />,
  Cloud: <Cloud size={16} />,
};

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[var(--clr-bg)]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Skills"
          title="Tools of the trade"
          description="Technologies I use day-to-day and have built production systems with."
          className="mb-12"
        />

        <Tabs.Root defaultValue={skillCategories[0]?.id ?? ""}>
          {/* Tab list */}
          <Tabs.List className="flex flex-wrap gap-2 mb-10 border-b border-[var(--clr-border)] pb-1">
            {skillCategories.map((cat) => (
              <Tabs.Trigger
                key={cat.id}
                value={cat.id}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-t-lg -mb-px border-b-2 transition-colors",
                  "border-transparent text-[var(--clr-muted)] hover:text-[var(--clr-text)]",
                  "data-[state=active]:border-[var(--clr-accent)] data-[state=active]:text-[var(--clr-accent)]"
                )}
              >
                {iconMap[cat.icon]}
                {cat.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {/* Tab panels */}
          {skillCategories.map((cat) => (
            <Tabs.Content key={cat.id} value={cat.id}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} skill={skill} />
                ))}
              </div>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
