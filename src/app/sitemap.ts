import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

// Update when page copy changes.
const LAST_MODIFIED = "2026-12-19";

const ROUTES = [
  { path: "", priority: 1 },
  { path: "/how-we-work", priority: 0.9 },
  { path: "/supply", priority: 0.9 },
  { path: "/quality", priority: 0.8 },
  { path: "/partners", priority: 0.8 },
  { path: "/sourcing", priority: 0.7 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.9 },
  { path: "/privacy", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({
    url: `${SITE.url}${r.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
