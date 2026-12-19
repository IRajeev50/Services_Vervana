"use client";

import * as React from "react";
import { track } from "@/lib/analytics";

/**
 * One document-level click listener so links can stay server-rendered.
 * Add data-event="cta_click" data-location="hero" data-label="..." to any link.
 * tel: links send phone_click; wa.me links send whatsapp_click.
 */
export function AnalyticsListener() {
  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a,button");
      if (!el) return;
      const href = el.getAttribute("href") || "";
      let event = el.dataset.event;
      if (!event && href.startsWith("tel:")) event = "phone_click";
      if (!event && href.includes("wa.me/")) event = "whatsapp_click";
      if (!event) return;
      const props: Record<string, string> = {};
      if (el.dataset.location) props.location = el.dataset.location;
      if (el.dataset.label) props.label = el.dataset.label;
      track(event, props);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
