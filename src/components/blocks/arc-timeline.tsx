"use client";

import * as React from "react";
import { AnimatePresence, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import type { Step } from "@/content/process";

const STEP_DEG = 34;

/** One aura colour per step: warm demand, green sourcing, ripe quality, bright supply. */
const AURAS = ["#E89A3C", "#93A862", "#D0556F", "#F2C14E"];

/**
 * How supply works, as a dial on a dark stage. The section pins; scrolling turns the
 * dial so the active step sits at the top, a coloured aura glows behind the centre,
 * and the step's number, title and detail fill it.
 * Shown from 1024px with motion allowed; otherwise the plain list (`fallback`).
 */
export function ArcTimeline({ steps, fallback }: { steps: Step[]; fallback: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const pos = useTransform(scrollYProgress, [0.05, 0.95], [0, steps.length - 1], { clamp: true });
  const smooth = useSpring(pos, { stiffness: 120, damping: 24, mass: 0.6 });
  const rotate = useTransform(smooth, (v) => -v * STEP_DEG);
  const fill = useTransform(smooth, [0, steps.length - 1], [0, 1]);
  const [active, setActive] = React.useState(0);
  useMotionValueEvent(pos, "change", (v) => {
    const i = Math.round(v);
    setActive((cur) => (cur === i ? cur : i));
  });
  const s = steps[active];
  const aura = AURAS[active % AURAS.length];

  return (
    <>
      <div className="lg:hidden motion-reduce:lg:block">{fallback}</div>
      <div
        ref={ref}
        className="relative hidden bg-night lg:block motion-reduce:lg:hidden"
        style={{ height: `${100 + steps.length * 45}svh` }}
      >
        <div
          className="aura-stage sticky top-[var(--header-h)] h-[calc(100svh-var(--header-h))] overflow-hidden bg-night text-night-ink"
          style={{ "--aura": aura } as React.CSSProperties}
        >
          {/* Aura: a breathing glow in the step's colour, and a slow halo of light around it */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="aura-glow absolute left-1/2 top-[58%] size-[min(78vw,980px)] -translate-x-1/2 -translate-y-1/2 rounded-full" />
            <div className="aura-halo absolute left-1/2 top-[58%] size-[min(56vw,700px)] -translate-x-1/2 -translate-y-1/2 rounded-full" />
            <div className="aura-dust absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
          </div>

          {/* Dial: a large circle whose top arc shows; steps sit on it */}
          <m.div
            aria-hidden="true"
            style={{ rotate }}
            className="absolute left-1/2 top-[12%] size-[1400px] -translate-x-1/2 rounded-full border border-night-ink/15"
          >
            {steps.map((st, i) => (
              <div
                key={st.title}
                className="absolute left-1/2 top-0 h-1/2 origin-bottom"
                style={{ transform: `translateX(-50%) rotate(${i * STEP_DEG}deg)` }}
              >
                <div className="-mt-[8px] flex flex-col items-center">
                  <span
                    className="size-4 rounded-full border-2 transition-all duration-500"
                    style={
                      i <= active
                        ? { borderColor: AURAS[i], background: AURAS[i], boxShadow: `0 0 18px 4px ${AURAS[i]}aa` }
                        : { borderColor: "rgb(243 235 221 / .3)", background: "var(--night)" }
                    }
                  />
                  <span className={`mono tabular mt-4 whitespace-nowrap ${i === active ? "text-night-ink" : "text-night-ink-2"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`mt-1 whitespace-nowrap font-display text-h3 transition-colors duration-500 ${i === active ? "text-night-ink" : "text-night-ink-2/90"}`}
                  >
                    {st.title}
                  </span>
                </div>
              </div>
            ))}
          </m.div>

          <ol className="sr-only">
            {steps.map((st) => (
              <li key={st.title}>
                {st.title}. {st.body}
              </li>
            ))}
          </ol>

          {/* Centre: the active step, over a giant outlined number */}
          <div aria-hidden="true" className="container-site absolute inset-x-0 top-[40%] text-center">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.div
                key={active}
                initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span className="aura-number pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[64%] select-none font-display text-[clamp(12rem,20vw,19rem)] font-medium leading-none tracking-[-0.06em]">
                  {String(active + 1).padStart(2, "0")}
                </span>
                <p className="mono tabular relative" style={{ color: `color-mix(in oklab, ${aura} 70%, var(--night-ink))` }}>
                  Step {active + 1} of {steps.length}
                </p>
                <p className="aura-title relative mx-auto mt-4 -mb-[0.18em] max-w-[14ch] pb-[0.18em] font-display text-[clamp(3.25rem,6.6vw,6.25rem)] font-medium leading-[0.95] tracking-[-0.03em]">
                  {s.title}
                </p>
                <p className="prose-width relative mx-auto mt-6 text-lead text-night-ink/90">{s.body}</p>
              </m.div>
            </AnimatePresence>
          </div>

          {/* Progress: four segments filling in the aura colours */}
          <div aria-hidden="true" className="container-site absolute inset-x-0 bottom-8 flex items-center gap-3">
            {steps.map((st, i) => (
              <Segment key={st.title} fill={fill} i={i} n={steps.length} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/** Progress segment `i` of `n`, filling in its aura colour as the dial reaches that step. */
function Segment({ fill, i, n }: { fill: MotionValue<number>; i: number; n: number }) {
  const span = 1 / (n - 1);
  const width = useTransform(fill, (v) => {
    const t = i === 0 ? 1 : Math.min(1, Math.max(0, (v - (i - 1) * span) / span));
    return `${Math.round(t * 100)}%`;
  });
  return (
    <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-night-ink/10">
      <m.div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ background: AURAS[i], boxShadow: `0 0 12px ${AURAS[i]}`, width }}
      />
    </div>
  );
}
