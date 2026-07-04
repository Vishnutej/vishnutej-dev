import type { TimelineEvent } from "@/lib/types";
import { timelineSchema, parseContent } from "@/lib/schemas";
import raw from "@content/timeline.json";

// Edit your timeline in content/timeline.json — validated at build time.
export const timelineEvents: TimelineEvent[] = parseContent(
  timelineSchema,
  raw,
  "timeline.json"
);
