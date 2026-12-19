import { MapPin } from "lucide-react";
import { DELIVERY_POINTS } from "@/content/process";

/** Schematic NCR map: not to scale, positions are indicative only. */
function NcrMap() {
  return (
    <svg
      viewBox="0 0 400 260"
      role="img"
      aria-labelledby="ncr-map-title"
      className="h-auto w-full"
    >
      <title id="ncr-map-title">Schematic map of Delhi NCR showing delivery points in Delhi, Noida and Gurugram</title>
      <rect x="0" y="0" width="400" height="260" rx="16" fill="var(--sand)" />
      {/* Yamuna, schematic */}
      <path
        d="M228 10 C 240 60, 214 100, 236 140 S 250 210, 232 250"
        fill="none"
        stroke="var(--line)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M120 40 L 250 40 L 270 120 L 200 200 L 90 170 L 80 90 Z"
        fill="none"
        stroke="var(--leaf)"
        strokeOpacity="0.35"
        strokeDasharray="4 6"
        strokeWidth="2"
      />
      {[
        { x: 178, y: 82, label: "Delhi" },
        { x: 290, y: 150, label: "Noida" },
        { x: 112, y: 192, label: "Gurugram" },
      ].map((p) => (
        <g key={p.label}>
          <circle cx={p.x} cy={p.y} r="16" fill="var(--leaf)" fillOpacity="0.15" />
          <circle cx={p.x} cy={p.y} r="7" fill="var(--forest)" />
          <text
            x={p.x}
            y={p.y - 24}
            textAnchor="middle"
            fontSize="15"
            fontWeight="600"
            fill="var(--ink)"
            fontFamily="var(--font-sans)"
          >
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function DeliveryPoints() {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <NcrMap />
      </div>
      <div className="lg:col-span-8">
        <ul className="grid gap-6 md:grid-cols-3">
          {DELIVERY_POINTS.map((d) => (
            <li key={d.city} className="card card-hover p-6">
              <MapPin aria-hidden="true" className="size-5 text-leaf" />
              <h3 className="mt-4">{d.city}</h3>
              <p className="mt-1 text-sm font-semibold text-forest">{d.facility}</p>
              <p className="mt-3 text-[0.9375rem] text-muted">{d.line}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">Delivery point and window are confirmed per indent.</p>
      </div>
    </div>
  );
}
