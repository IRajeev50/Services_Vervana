"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

/** reducedMotion="user": with prefers-reduced-motion, transforms are skipped and opacity kept. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
