"use client";

import * as React from "react";
import { useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import type { Step } from "@/content/process";

const STEP_DEG = 34;

/**
 * How supply works, as a dial. The section pins; scrolling turns the dial so the
 * active step sits at the top, and its time, title and detail fill the centre.
 * Shown from 1024px with motion allowed; otherwise the plain list (`fallback`).
 */
export function ArcTimeline({ steps, fallback }: { steps: Step[]; fallback: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const pos = useTransform(scrollYProgress, [0.05, 0.95], [0, steps.length - 1], { clamp: true });
  const smooth = useSpring(pos, { stiffness: 120, damping: 24, mass: 0.6 });
  const rotate = useTransform(smooth, (v) => -v * STEP_DEG);
  const [active, setActive] = React.useState(0);
  useMotionValueEvent(pos, "change", (v) => {
    const i = Math.round(v);
    setActive((cur) => (cur === i ? cur : i));
  });
  const s = steps[active];

  return (
    <>
      <div className="lg:hidden motion-reduce:lg:block">{fallback}</div>
      <div
        ref={ref}
        className="relative hidden lg:block motion-reduce:lg:hidden"
        style={{ height: `${100 + steps.length * 45}svh` }}
      >
        <div className="sticky top-[var(--header-h)] h-[calc(100svh-var(--header-h))] overflow-hidden">
          {/* Dial: a large circle whose top arc shows; steps sit on it */}
          <m.div
            aria-hidden="true"
            style={{ rotate }}
            className="absolute left-1/2 top-[12%] size-[1400px] -translate-x-1/2 rounded-full border border-line-strong"
          >
            {steps.map((st, i) => (
              <div
                key={st.title}
                className="absolute left-1/2 top-0 h-1/2 origin-bottom"
                style={{ transform: `translateX(-50%) rotate(${i * STEP_DEG}deg)` }}
              >
                <div className="-mt-[7px] flex flex-col items-center">
                  <span className={`size-3.5 rounded-full border-2 ${i <= active ? "border-ink bg-ink" : "border-line-strong bg-bg"}`} />
                  <span className={`mono tabular mt-4 whitespace-nowrap ${i === active ? "text-ink" : "text-ink-2"}`}>
                    {String(i + 1).padStart(2, "0")}{st.time ? ` · ${st.time}` : ""}
                  </span>
                  <span className={`mt-1 whitespace-nowrap font-display text-h3 ${i === active ? "text-ink" : "text-ink-2/70"}`}>
                    {st.title}
                  </span>
                </div>
              </div>
            ))}
          </m.div>

          {/* Centre: the active step */}
          <ol className="sr-only">
            {steps.map((st) => (
              <li key={st.title}>
                {st.time ? `${st.time}: ` : ""}{st.title}. {st.body}
              </li>
            ))}
          </ol>
          <div aria-hidden="true" className="container-site absolute inset-x-0 top-[44%] text-center">
            <m.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <p className="mono tabular text-olive">
                Step {active + 1} of {steps.length}{s.time ? ` · ${s.time}` : ""}
              </p>
              <p className="mx-auto mt-4 max-w-[14ch] font-display text-[clamp(3rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-ink">
                {s.title}
              </p>
              <p className="prose-width mx-auto mt-6 text-lead text-ink-2">{s.body}</p>
            </m.div>
          </div>
        </div>
      </div>
    </>
  );
}
