import { Trophy, Star, Award, Mic, FileText, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements } from "@/data/achievements";
import type { AchievementCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

const iconMap: Record<AchievementCategory, React.ReactNode> = {
  certification: <Award size={20} />,
  award: <Trophy size={20} />,
  milestone: <Star size={20} />,
  speaking: <Mic size={20} />,
  publication: <FileText size={20} />,
};

const colorMap: Record<AchievementCategory, string> = {
  certification: "bg-blue-50 text-[var(--clr-accent)] dark:bg-blue-950/30",
  award: "bg-amber-50 text-amber-600 dark:bg-amber-950/30",
  milestone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30",
  speaking: "bg-purple-50 text-purple-600 dark:bg-purple-950/30",
  publication: "bg-rose-50 text-rose-600 dark:bg-rose-950/30",
};

const categoryLabel: Record<AchievementCategory, string> = {
  certification: "Certification",
  award: "Award",
  milestone: "Milestone",
  speaking: "Speaking",
  publication: "Publication",
};

export function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 bg-[var(--clr-surface)]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Achievements"
          title="Milestones & recognition"
          description="Certifications, awards, and moments worth remembering."
          className="mb-12"
        />

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="break-inside-avoid rounded-xl border border-[var(--clr-border)] bg-[var(--clr-bg)] p-5 flex gap-4 hover:border-[var(--clr-accent)]/30 hover:shadow-md transition-all duration-300"
            >
              {/* Icon */}
              <div
                className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5",
                  colorMap[item.category]
                )}
              >
                {iconMap[item.category]}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="text-xs font-medium text-[var(--clr-muted)] uppercase tracking-wide">
                    {categoryLabel[item.category]}
                  </span>
                  <span className="text-xs text-[var(--clr-muted)] flex-shrink-0">{item.year}</span>
                </div>
                <h3
                  className="text-sm font-semibold text-[var(--clr-text)] leading-snug"
                  style={{ fontFamily: "var(--font-display-var)" }}
                >
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--clr-accent)] transition-colors"
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="text-xs text-[var(--clr-muted)] mt-0.5">{item.issuer}</p>
                {item.description && (
                  <p className="text-xs text-[var(--clr-muted)] mt-2 leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
