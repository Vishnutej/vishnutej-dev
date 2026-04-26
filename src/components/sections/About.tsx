import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { siteConfig } from "@/data/config";
import { timelineEvents } from "@/data/timeline";

const startYear = 2017;
const yearsExp = new Date().getFullYear() - startYear;
const techCount = 20;
const projectCount = timelineEvents.filter((e) => e.type === "work").length;

const stats = [
  { value: `${yearsExp}+`, label: "Years of Experience" },
  { value: `${techCount}+`, label: "Technologies Used" },
  { value: `${projectCount}+`, label: "Work Roles" },
];

export function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[var(--clr-surface)]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="About Me"
          title="The person behind the code"
          className="mb-16"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Avatar */}
          <div className="flex justify-center lg:justify-end order-first lg:order-last">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--clr-accent)]/20 to-[var(--clr-highlight)]/10 -rotate-3" />
              <div className="relative w-full h-full rounded-2xl bg-[var(--clr-surface-up)] border border-[var(--clr-border)] flex items-center justify-center overflow-hidden">
                {/* Replace src with your actual headshot */}
                <span className="text-6xl select-none">👨‍💻</span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-5">
            <p className="text-base text-[var(--clr-muted)] leading-relaxed">
              I&apos;m <span className="text-[var(--clr-text)] font-medium">{siteConfig.name}</span>,
              a senior software developer with {yearsExp}+ years of experience building scalable
              backend systems and thoughtful frontend experiences. I care deeply about code quality,
              developer ergonomics, and shipping things that actually work.
            </p>
            <p className="text-base text-[var(--clr-muted)] leading-relaxed">
              I&apos;ve worked across the full stack — from architecting microservices and designing
              APIs to building interactive dashboards and leading cross-functional engineering teams.
              I gravitate toward TypeScript, Node.js, and the modern React ecosystem, and I&apos;m
              always curious about distributed systems and observability.
            </p>
            <p className="text-base text-[var(--clr-muted)] leading-relaxed">
              Outside of work I contribute to open source, write about things I&apos;ve learned,
              and occasionally speak at local meetups. I&apos;m based in{" "}
              <span className="text-[var(--clr-text)] font-medium">{siteConfig.location}</span> and
              open to remote opportunities globally.
            </p>

            {/* Social links */}
            <div className="flex gap-3 pt-2">
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[var(--clr-accent)] hover:underline"
              >
                GitHub →
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[var(--clr-accent)] hover:underline"
              >
                LinkedIn →
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--clr-border)] rounded-2xl overflow-hidden border border-[var(--clr-border)]">
          {stats.map(({ value, label }) => (
            <AnimatedCounter key={label} value={value} label={label} />
          ))}
        </div>
      </div>
    </section>
  );
}
