"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "motion/react";
import { STATS } from "@/content/site";

function CountUp({ to, start }: { to: number; start: boolean }) {
  const reduce = useReducedMotion();
  const [n, setN] = React.useState(reduce ? to : 0);
  React.useEffect(() => {
    if (!start || reduce) return;
    const t0 = performance.now();
    const dur = 200 * Math.max(1, Math.min(to, 6)); // ~200ms per step, capped
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round(p * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, reduce, to]);
  return <>{reduce ? to : n}</>;
}

/** Optional "by the numbers" strip. Shown only when SHOW_STATS = true in content/site.ts. */
export function StatsStrip() {
  const ref = React.useRef<HTMLDListElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <dl ref={ref} className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {STATS.map((s) => (
        <div key={s.label} className="flex flex-col-reverse border-t border-line pt-4">
          <dt className="mt-2 text-muted">{s.label}</dt>
          <dd className="tabular font-display text-5xl font-semibold text-forest">
            {typeof s.value === "number" ? <CountUp to={s.value} start={inView} /> : s.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
