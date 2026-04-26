import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateStr: string): string {
  const [year, month] = dateStr.split("-");
  if (!year) return "";
  if (!month) return year;
  const date = new Date(Number(year), Number(month) - 1);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function formatDateRange(start: string, end?: string, isCurrent?: boolean): string {
  const startFormatted = formatDate(start);
  if (isCurrent) return `${startFormatted} — Present`;
  if (!end) return startFormatted;
  return `${startFormatted} — ${formatDate(end)}`;
}
