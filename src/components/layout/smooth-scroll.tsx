"use client";

import * as React from "react";
import "lenis/dist/lenis.css";

/**
 * Weighted wheel scrolling (Lenis) for the scroll stories. Off for
 * prefers-reduced-motion and on touch devices (native scrolling is better there).
 * Loaded after first paint so it never delays content.
 */
export function SmoothScroll() {
  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;
    let lenis: { destroy: () => void } | null = null;
    let cancelled = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ autoRaf: true, anchors: { offset: -88 }, lerp: 0.12 });
    });
    return () => {
      cancelled = true;
      lenis?.destroy();
    };
  }, []);
  return null;
}
