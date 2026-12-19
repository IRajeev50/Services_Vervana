"use client";

import * as m from "motion/react-m";
import type { Step } from "@/content/process";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Six steps. ≥1024px: six columns joined by a 1px line that draws left to right on first view.
 * 768–1023px: horizontal scroll-snap cards. <768px: vertical list with a left rule.
 */
export function ProcessTimeline({ steps, label = "Process steps" }: { steps: Step[]; label?: string }) {
  return (
    <div className="relative">
      <m.div
        aria-hidden="true"
        className="absolute left-0 right-0 top-[5px] hidden h-px origin-left bg-ink/25 lg:block"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: EASE }}
      />
      <ol
        tabIndex={0}
        aria-label={label}
        className={cn(
          "relative grid border-l border-line pl-6",
          "md:-mx-12 md:flex md:snap-x md:snap-mandatory md:gap-4 md:overflow-x-auto md:border-l-0 md:px-12 md:pb-4",
          "lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0",
        )}
      >
        {steps.map((s, i) => (
          <m.li
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.48, ease: EASE, delay: 0.1 + i * 0.06 }}
            className="relative pb-10 last:pb-0 md:w-[260px] md:shrink-0 md:snap-start md:rounded-[8px] md:border md:border-line md:bg-surface md:p-6 lg:w-auto lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-[3px] size-[9px] rounded-full bg-olive md:hidden lg:static lg:mb-6 lg:block"
            />
            <div className="flex items-center gap-3">
              <span className="mono tabular text-olive">{String(i + 1).padStart(2, "0")}</span>
              {s.time && <span className="mono tabular text-ink-2">{s.time}</span>}
            </div>
            <h3 className="mt-3 text-[1.25rem]">{s.title}</h3>
            <p className="mt-2 text-[0.9375rem] text-ink-2">{s.body}</p>
          </m.li>
        ))}
      </ol>
    </div>
  );
}
