import type { SkillCategory } from "@/lib/types";
import { skillsSchema, parseContent } from "@/lib/schemas";
import raw from "@content/skills.json";

// Edit your skills in content/skills.json — validated at build time.
export const skillCategories: SkillCategory[] = parseContent(
  skillsSchema,
  raw,
  "skills.json"
);
