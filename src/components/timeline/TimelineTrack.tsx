"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function TimelineTrack() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className="relative flex justify-center">
      {/* Background line (full height, muted) */}
      <div className="absolute inset-x-0 flex justify-center h-full">
        <div className="w-px h-full bg-[var(--clr-border)]" />
      </div>

      {/* Animated accent line (draws in top-to-bottom) */}
      <motion.div
        className="w-px origin-top"
        style={{
          background: `linear-gradient(to bottom, var(--clr-accent), color-mix(in srgb, var(--clr-accent) 20%, var(--clr-border)))`,
          height: "100%",
        }}
        initial={reduced ? false : { scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}
