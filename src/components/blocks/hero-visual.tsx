"use client";

import * as React from "react";
import Image from "next/image";
import type { HeroScene } from "./hero-3d";

const POSTER = "/images/hero/produce-poster-4x3.jpg";

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Hero visual. The static poster is the LCP image and what mobile,
 * reduced-motion and no-WebGL visitors see. On ≥768px with WebGL, the 3D
 * apple loads after first paint (idle) and fades in over the poster.
 */
export function HeroVisual() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [live, setLive] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!wide || reduce || saveData || !webglAvailable()) return;

    let scene: HeroScene | null = null;
    let cancelled = false;
    const still = new URLSearchParams(window.location.search).has("still");
    const start = () => {
      import("./hero-3d")
        .then(({ mountHero }) => {
          if (cancelled || !ref.current) return;
          scene = mountHero(ref.current, { still });
          requestAnimationFrame(() => setLive(true));
        })
        .catch(() => {
          /* keep the poster */
        });
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const id = w.requestIdleCallback ? w.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 1200);
    return () => {
      cancelled = true;
      if (!w.requestIdleCallback) window.clearTimeout(id);
      scene?.dispose();
    };
  }, []);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-bg">
      <Image
        src={POSTER}
        alt="A single red apple on a plain cream background, lit from the left"
        width={1600}
        height={1200}
        priority
        fetchPriority="high"
        quality={80}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[480ms] ${live ? "opacity-0" : "opacity-100"}`}
      />
      <div
        ref={ref}
        className={`absolute inset-0 transition-opacity duration-[480ms] ${live ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
