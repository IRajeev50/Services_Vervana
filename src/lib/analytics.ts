"use client";

type Props = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Send a custom event to GA4, if it is configured and the visitor accepted the
 * consent banner. Without NEXT_PUBLIC_GA_ID this does nothing.
 */
export function track(event: string, props?: Props) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", event, props ?? {});
  }
}
