import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  label,
  title,
  description,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
      <span className="text-xs font-semibold uppercase tracking-widest text-[var(--clr-accent)] font-[var(--font-mono-var)]">
        {label}
      </span>
      <h2
        className="mt-2 text-3xl font-bold tracking-tight text-[var(--clr-text)] sm:text-4xl"
        style={{ fontFamily: "var(--font-display-var)" }}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-[var(--clr-muted)] text-base leading-relaxed mx-auto">
          {description}
        </p>
      )}
      <div
        className={cn(
          "mt-4 h-px w-12 bg-[var(--clr-accent)] rounded-full",
          align === "center" ? "mx-auto" : ""
        )}
      />
    </div>
  );
}
