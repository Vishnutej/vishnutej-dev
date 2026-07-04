import type { SiteConfig } from "@/lib/types";
import { siteConfigSchema, parseContent } from "@/lib/schemas";
import raw from "@content/profile.json";

// Edit your details in content/profile.json — validated at build time.
export const siteConfig: SiteConfig = parseContent(
  siteConfigSchema,
  raw,
  "profile.json"
);
