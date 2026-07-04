import type { Project } from "@/lib/types";
import { projectsSchema, parseContent } from "@/lib/schemas";
import raw from "@content/projects.json";

// Edit your projects in content/projects.json — validated at build time.
export const projects: Project[] = parseContent(
  projectsSchema,
  raw,
  "projects.json"
);
