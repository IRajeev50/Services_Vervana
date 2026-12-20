"use client";

import * as React from "react";
import type { Map as LeafletMap } from "leaflet";

/** Real coordinates (city centres) for the cities we supply. */
export const MAP_PINS = [
  { label: "Delhi NCR", lat: 28.6139, lng: 77.209 },
  { label: "Lucknow", lat: 26.8467, lng: 80.9462 },
  { label: "Varanasi", lat: 25.3176, lng: 82.9739 },
] as const;

/**
 * Real map (OpenStreetMap tiles, toned to the site palette) with a pin per city.
 * Leaflet and the tiles load only when the map scrolls into view, so the page's
 * first load is unaffected. Until then, and without JavaScript, `fallback` shows.
 * Wheel zoom is off, and on touch screens dragging is off, so the page always scrolls over the map.
 */
export function RegionMap({ fallback }: { fallback: React.ReactNode }) {
  const box = React.useRef<HTMLDivElement>(null);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const el = box.current;
    if (!el) return;
    let map: LeafletMap | null = null;
    let cancelled = false;

    const io = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const L = (await import("leaflet")).default;
        await import("leaflet/dist/leaflet.css");
        if (cancelled || !box.current) return;
        map = L.map(box.current, {
          scrollWheelZoom: false,
          // On touch screens one-finger drags must scroll the page, not the map.
          dragging: !L.Browser.mobile,
          touchZoom: !L.Browser.mobile,
          zoomControl: false,
          attributionControl: true,
          zoomSnap: 0.25,
          // Keep the view on the Delhi to Varanasi belt, south of 29.7°N so no disputed border is ever in view.
          maxBounds: L.latLngBounds([21.0, 73.5], [29.7, 87.5]),
          maxBoundsViscosity: 1,
        });
        L.control.zoom({ position: "topright" }).addTo(map);
        // OpenStreetMap's own tiles: no key needed; the credit is required by its tile policy.
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 12,
          minZoom: 4,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);
        const pts = MAP_PINS.map((p) => L.latLng(p.lat, p.lng));
        MAP_PINS.forEach((p) => {
          L.marker([p.lat, p.lng], {
            title: p.label,
            alt: p.label,
            keyboard: false,
            icon: L.divIcon({
              className: "vv-pin",
              html: `<span class="vv-pin-dot"></span><span class="vv-pin-label">${p.label}</span>`,
              iconSize: [18, 18],
              iconAnchor: [9, 9],
            }),
          }).addTo(map!);
        });
        L.polyline(pts, { color: "#5e6e3c", weight: 2, dashArray: "4 8", opacity: 0.7 }).addTo(map);
        map.fitBounds(L.latLngBounds(pts), { paddingTopLeft: [40, 48], paddingBottomRight: [130, 48] });
        // No zooming out past the fitted view.
        map.setMinZoom(map.getZoom());
        setReady(true);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      map?.remove();
    };
  }, []);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border border-line bg-surface">
      <div
        ref={box}
        role="img"
        aria-label="Map of North India with pins at Delhi NCR, Lucknow and Varanasi, the cities we supply"
        className="absolute inset-0 z-0"
      />
      {!ready && <div className="absolute inset-0 z-10">{fallback}</div>}
    </div>
  );
}
