import { ExternalLink, Folder } from "lucide-react";
import { Badge } from "./Badge";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

const statusColors = {
  active: "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/30 dark:border-emerald-900",
  archived: "bg-[var(--clr-surface-up)] text-[var(--clr-muted)] border-[var(--clr-border)]",
  "in-progress": "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/30 dark:border-amber-900",
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <div
      className={cn(
        "group flex flex-col rounded-xl border border-[var(--clr-border)] bg-[var(--clr-surface)] p-6 transition-all duration-300 hover:border-[var(--clr-accent)]/30 hover:shadow-lg hover:-translate-y-0.5",
        featured && "md:col-span-2"
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-[var(--clr-accent)] flex-shrink-0">
          <Folder size={20} />
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-xs font-medium px-2 py-0.5 rounded-md border",
              statusColors[project.status]
            )}
          >
            {project.status === "in-progress" ? "In Progress" : project.status.charAt(0).toUpperCase() + project.status.slice(1)}
          </span>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View on GitHub"
              className="text-[var(--clr-muted)] hover:text-[var(--clr-text)] transition-colors"
            >
              <GithubIcon size={18} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View live site"
              className="text-[var(--clr-muted)] hover:text-[var(--clr-text)] transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <h3
        className="text-base font-semibold text-[var(--clr-text)] mb-2 group-hover:text-[var(--clr-accent)] transition-colors"
        style={{ fontFamily: "var(--font-display-var)" }}
      >
        {project.title}
      </h3>
      <p className="text-sm text-[var(--clr-muted)] leading-relaxed flex-1">
        {project.description}
      </p>

      {/* Tech stack */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.techStack.map((tech) => (
          <Badge key={tech} variant="default">
            {tech}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.744.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.304-5.467-1.334-5.467-5.933 0-1.31.468-2.382 1.235-3.22-.124-.304-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23A11.51 11.51 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.12 3.176.77.838 1.233 1.91 1.233 3.22 0 4.61-2.807 5.625-5.48 5.922.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
