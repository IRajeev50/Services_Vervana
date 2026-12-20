"use client";

import * as React from "react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";

/**
 * One line of very large type that slides sideways as the page scrolls.
 * Decorative (aria-hidden); the same words appear as real text elsewhere.
 * With reduced motion it simply sits still.
 */
export function BigMarquee({ words, className }: { words: string[]; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", "-38%"]);
  const reduce = useReducedMotion();
  const line = [...words, ...words].join("  ·  ");
  return (
    <div ref={ref} aria-hidden="true" className={`overflow-hidden py-10 md:py-16 ${className ?? ""}`}>
      <m.p
        style={reduce ? undefined : { x }}
        className="whitespace-nowrap font-display text-[clamp(4.5rem,13vw,13rem)] font-medium leading-none tracking-[-0.04em]"
      >
        {line}
      </m.p>
    </div>
  );
}
