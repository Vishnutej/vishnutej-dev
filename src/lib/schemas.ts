import { z } from "zod";

/**
 * Runtime validation for everything under `content/*.json`.
 *
 * These schemas are the single source of truth for the shape of your content.
 * When you edit a file in `content/`, it is validated against the matching
 * schema at build time (and in dev). A mistake fails the build with a clear
 * message that points at the exact field, instead of a cryptic runtime crash.
 */

/* ── Site profile (content/profile.json) ───────────────────────── */
export const navItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1), // "#section" for anchors, "/path" for pages
});

export const siteConfigSchema = z.object({
  name: z.string().min(1),
  title: z.string().min(1),
  tagline: z.string().min(1),
  siteUrl: z.string().url(),
  email: z.string().email(),
  location: z.string().min(1),
  resumeUrl: z.string().min(1),
  social: z.object({
    github: z.string().url(),
    linkedin: z.string().url(),
    twitter: z.string().url().optional(),
  }),
  nav: z.array(navItemSchema).min(1),
});

/* ── Timeline (content/timeline.json) ──────────────────────────── */
const monthDate = z
  .string()
  .regex(/^\d{4}-\d{2}$/, 'must be in "YYYY-MM" format, e.g. "2021-03"');

export const timelineEventSchema = z.object({
  id: z.string().min(1),
  type: z.enum(["work", "education", "certification", "achievement", "project"]),
  title: z.string().min(1),
  organization: z.string().min(1),
  organizationUrl: z.string().url().optional(),
  startDate: monthDate,
  endDate: monthDate.optional(),
  isCurrent: z.boolean().optional(),
  location: z.string().optional(),
  description: z.string().min(1),
  highlights: z.array(z.string()).optional(),
  skills: z.array(z.string()).optional(),
  logoUrl: z.string().optional(),
  badgeUrl: z.string().optional(),
});

export const timelineSchema = z.array(timelineEventSchema);

/* ── Skills (content/skills.json) ──────────────────────────────── */
export const skillSchema = z.object({
  name: z.string().min(1),
  level: z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
  ]),
  yearsOfExperience: z.number().nonnegative().optional(),
});

export const skillCategorySchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  icon: z.string().min(1), // lucide-react icon name, e.g. "Code2"
  skills: z.array(skillSchema).min(1),
});

export const skillsSchema = z.array(skillCategorySchema);

/* ── Projects (content/projects.json) ──────────────────────────── */
export const projectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  type: z.enum(["work", "open-source", "side-project"]),
  description: z.string().min(1),
  longDescription: z.string().optional(),
  imageUrl: z.string().optional(),
  techStack: z.array(z.string()).min(1),
  githubUrl: z.string().url().optional(),
  liveUrl: z.string().url().optional(),
  featured: z.boolean(),
  year: z.number().int(),
  status: z.enum(["active", "archived", "in-progress"]),
});

export const projectsSchema = z.array(projectSchema);

/* ── Achievements (content/achievements.json) ──────────────────── */
export const achievementSchema = z.object({
  id: z.string().min(1),
  category: z.enum([
    "certification",
    "award",
    "publication",
    "speaking",
    "milestone",
  ]),
  title: z.string().min(1),
  issuer: z.string().min(1),
  year: z.number().int(),
  month: z.number().int().min(1).max(12).optional(),
  url: z.string().url().optional(),
  description: z.string().optional(),
  iconName: z.string().optional(), // lucide-react icon name
});

export const achievementsSchema = z.array(achievementSchema);

/* ── Certificates (content/certificates.json) ──────────────────── */
export const certificateSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  issuer: z.string().min(1),
  date: monthDate,
  description: z.string().min(1),
  skills: z.array(z.string()).optional(),
  credentialUrl: z.string().url().optional(),
  credentialId: z.string().optional(),
});

export const certificateGroupSchema = z.object({
  topic: z.string().min(1),
  certificates: z.array(certificateSchema).min(1),
});

export const certificatesSchema = z.array(certificateGroupSchema);

/**
 * Validate a piece of content and return it typed. On failure, throws an
 * error that names the file and each offending field, so build logs read like:
 *
 *   ❌ Invalid content in content/timeline.json:
 *      • [2].startDate: must be in "YYYY-MM" format, e.g. "2021-03"
 */
export function parseContent<T>(
  schema: z.ZodType<T>,
  data: unknown,
  source: string
): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => {
        const path = i.path.length ? i.path.join(".") : "(root)";
        return `   • ${path}: ${i.message}`;
      })
      .join("\n");
    throw new Error(
      `\n\n❌ Invalid content in content/${source}:\n${issues}\n\n` +
        `Fix the file above and rebuild. See content/README.md for the field guide.\n`
    );
  }
  return result.data;
}
