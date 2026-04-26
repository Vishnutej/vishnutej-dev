import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineRoot } from "@/components/timeline/TimelineRoot";

export function Timeline() {
  return (
    <section id="timeline" className="py-24 px-6 bg-[var(--clr-surface)]">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          label="Career"
          title="My journey so far"
          description="Click any node to expand the details of each role, education, or milestone."
          className="mb-16"
        />
        <TimelineRoot />
      </div>
    </section>
  );
}
