"use client";

import { track as vercelTrack } from "@vercel/analytics";

type Props = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Send a custom event to Vercel Analytics and, if loaded, GA4. */
export function track(event: string, props?: Props) {
  try {
    vercelTrack(event, props);
  } catch {
    /* analytics must never break the page */
  }
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", event, props ?? {});
  }
}
