"use client";

import * as React from "react";
import * as m from "motion/react-m";
import { useScroll, useSpring } from "motion/react";
import type { Step } from "@/content/process";
import { cn } from "@/lib/utils";

/**
 * Six steps. ≥1024px: six columns with a progress line tied to scroll.
 * 768–1023px: horizontal scroll-snap cards. <768px: vertical list with a left rule.
 */
export function ProcessTimeline({ steps, label = "Process steps" }: { steps: Step[]; label?: string }) {
  const ref = React.useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute left-0 right-0 top-[22px] hidden h-px bg-line lg:block">
        <m.div className="h-full origin-left bg-leaf" style={{ scaleX }} />
      </div>
      <ol
        ref={ref}
        tabIndex={0}
        aria-label={label}
        className={cn(
          "relative grid gap-0 border-l border-line pl-6",
          "md:-mx-6 md:flex md:snap-x md:snap-mandatory md:gap-4 md:overflow-x-auto md:border-l-0 md:px-6 md:pb-4",
          "lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0",
        )}
      >
        {steps.map((s, i) => (
          <m.li
            key={s.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.08 }}
            className="relative pb-8 last:pb-0 md:w-[260px] md:shrink-0 md:snap-start md:pb-0 lg:w-auto"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-3 size-3 rounded-full border-2 border-cream bg-leaf md:hidden"
            />
            <div className="flex h-11 items-center gap-2">
              <span className="tabular inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-cream font-display text-lg font-semibold text-forest">
                {i + 1}
              </span>
              {s.time && (
                <span className="tabular rounded-full bg-sand px-3 py-1 text-xs font-semibold text-forest">
                  {s.time}
                </span>
              )}
            </div>
            <div className="mt-4 md:h-[calc(100%-60px)] md:rounded-[16px] md:border md:border-line md:bg-white md:p-5 lg:h-auto lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
              <h3 className="text-[1.25rem]">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-muted">{s.body}</p>
            </div>
          </m.li>
        ))}
      </ol>
    </div>
  );
}
