import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Award, Calendar } from "lucide-react";
import { certificateGroups } from "@/data/certificates";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/config";

export const metadata: Metadata = {
  title: "Certificates",
  description: `Courses and certifications completed by ${siteConfig.name}.`,
};

function formatDate(dateStr: string) {
  const [year, month] = dateStr.split("-");
  if (!year) return "";
  if (!month) return year;
  return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

const totalCount = certificateGroups.reduce(
  (sum, g) => sum + g.certificates.length,
  0
);

export default function CertificatesPage() {
  return (
    <main className="min-h-screen pt-24 pb-20 px-6 bg-[var(--clr-bg)]">
      <div className="mx-auto max-w-4xl">

        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[var(--clr-muted)] hover:text-[var(--clr-accent)] transition-colors mb-10"
        >
          <ArrowLeft size={14} /> Back home
        </Link>

        {/* Header */}
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--clr-accent)] font-mono mb-2">
            Learning
          </p>
          <h1
            className="text-4xl font-bold text-[var(--clr-text)]"
            style={{ fontFamily: "var(--font-display-var)" }}
          >
            Certificates &amp; Courses
          </h1>
          <p className="mt-3 text-[var(--clr-muted)]">
            {totalCount} courses and certifications across {certificateGroups.length} topics.
          </p>

          {/* Topic jump links */}
          <div className="mt-6 flex flex-wrap gap-2">
            {certificateGroups.map((group) => (
              <a
                key={group.topic}
                href={`#${group.topic.toLowerCase().replace(/\s+&?\s*/g, "-")}`}
                className="text-xs px-3 py-1.5 rounded-full border border-[var(--clr-border)] text-[var(--clr-muted)] hover:border-[var(--clr-accent)]/50 hover:text-[var(--clr-accent)] transition-colors"
              >
                {group.topic}
              </a>
            ))}
          </div>
        </div>

        {/* Groups */}
        <div className="space-y-16">
          {certificateGroups.map((group) => {
            const anchor = group.topic.toLowerCase().replace(/\s+&?\s*/g, "-");
            return (
              <section key={group.topic} id={anchor}>
                {/* Sub-header */}
                <div className="flex items-center gap-4 mb-6">
                  <h2
                    className="text-xl font-bold text-[var(--clr-text)] whitespace-nowrap"
                    style={{ fontFamily: "var(--font-display-var)" }}
                  >
                    {group.topic}
                  </h2>
                  <div className="flex-1 h-px bg-[var(--clr-border)]" />
                  <span className="text-xs text-[var(--clr-muted)] font-mono whitespace-nowrap">
                    {group.certificates.length} course{group.certificates.length !== 1 ? "s" : ""}
                  </span>
                </div>

                {/* Certificate cards */}
                <div className="grid grid-cols-1 gap-4">
                  {group.certificates.map((cert) => (
                    <div
                      key={cert.id}
                      className="rounded-xl border border-[var(--clr-border)] bg-[var(--clr-surface)] p-6 hover:border-[var(--clr-accent)]/30 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-[var(--clr-accent)] flex-shrink-0 mt-0.5">
                          <Award size={18} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3 flex-wrap">
                            <div>
                              <h3
                                className="text-base font-semibold text-[var(--clr-text)] leading-snug"
                                style={{ fontFamily: "var(--font-display-var)" }}
                              >
                                {cert.title}
                              </h3>
                              <div className="flex items-center gap-2 mt-1 text-sm text-[var(--clr-muted)]">
                                <span>{cert.issuer}</span>
                                <span>·</span>
                                <span className="flex items-center gap-1">
                                  <Calendar size={11} />
                                  {formatDate(cert.date)}
                                </span>
                              </div>
                            </div>

                            {cert.credentialUrl && (
                              <a
                                href={cert.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--clr-accent)] hover:underline flex-shrink-0"
                              >
                                View credential <ExternalLink size={11} />
                              </a>
                            )}
                          </div>

                          <p className="mt-3 text-sm text-[var(--clr-muted)] leading-relaxed">
                            {cert.description}
                          </p>

                          {cert.skills && cert.skills.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {cert.skills.map((s) => (
                                <Badge key={s} variant="accent">{s}</Badge>
                              ))}
                            </div>
                          )}

                          {cert.credentialId && (
                            <p className="mt-2 text-xs text-[var(--clr-muted)] font-mono">
                              ID: {cert.credentialId}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
