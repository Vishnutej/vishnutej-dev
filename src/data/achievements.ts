import type { Achievement } from "@/lib/types";
import { achievementsSchema, parseContent } from "@/lib/schemas";
import raw from "@content/achievements.json";

// Edit your achievements in content/achievements.json — validated at build time.
export const achievements: Achievement[] = parseContent(
  achievementsSchema,
  raw,
  "achievements.json"
);
