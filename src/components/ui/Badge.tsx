import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "accent" | "highlight";
}

const variantClasses = {
  default:
    "bg-[var(--clr-surface-up)] text-[var(--clr-muted)] border border-[var(--clr-border)]",
  accent:
    "bg-blue-50 text-[var(--clr-accent)] border border-blue-100 dark:bg-blue-950/30 dark:border-blue-900",
  highlight:
    "bg-amber-50 text-amber-700 border border-amber-100 dark:bg-amber-950/30 dark:border-amber-900",
};

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        "font-[var(--font-mono-var)]",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
