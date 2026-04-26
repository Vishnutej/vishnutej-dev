"use client";

import { ArrowDown, Download } from "lucide-react";
import { siteConfig } from "@/data/config";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center animated-gradient overflow-hidden"
    >
      {/* Subtle dot grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--clr-text) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Eyebrow */}
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--clr-accent)] font-[var(--font-mono-var)]">
          {siteConfig.location} · Available for opportunities
        </p>

        {/* Name */}
        <h1
          className="text-5xl font-extrabold tracking-tight text-[var(--clr-text)] sm:text-7xl lg:text-8xl"
          style={{ fontFamily: "var(--font-display-var)", lineHeight: 1.05 }}
        >
          {siteConfig.name}
        </h1>

        {/* Title */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[var(--clr-accent)] rounded-full" />
          <p className="text-lg font-medium text-[var(--clr-muted)] sm:text-xl">
            {siteConfig.title}
          </p>
          <span className="h-px w-8 bg-[var(--clr-accent)] rounded-full" />
        </div>

        {/* Tagline */}
        <p className="mt-6 max-w-xl mx-auto text-base text-[var(--clr-muted)] leading-relaxed sm:text-lg">
          {siteConfig.tagline}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[var(--clr-accent)] text-white text-sm font-semibold hover:bg-[var(--clr-accent-h)] transition-colors shadow-sm"
          >
            View My Work
          </a>
          <a
            href={siteConfig.resumeUrl}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-[var(--clr-border)] text-[var(--clr-text)] text-sm font-semibold hover:bg-[var(--clr-surface-up)] transition-colors"
          >
            <Download size={16} />
            Download Resume
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
        aria-label="Scroll to about section"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[var(--clr-muted)] hover:text-[var(--clr-accent)] transition-colors animate-bounce"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
