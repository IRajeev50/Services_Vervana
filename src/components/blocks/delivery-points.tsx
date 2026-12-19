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
      <rect x="0" y="0" width="400" height="260" rx="16" fill="var(--surface)" stroke="var(--border)" />
      {/* Yamuna, schematic */}
      <path
        d="M228 10 C 240 60, 214 100, 236 140 S 250 210, 232 250"
        fill="none"
        stroke="var(--border)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M120 40 L 250 40 L 270 120 L 200 200 L 90 170 L 80 90 Z"
        fill="none"
        stroke="var(--olive)"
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
          <circle cx={p.x} cy={p.y} r="16" fill="var(--olive)" fillOpacity="0.14" />
          <circle cx={p.x} cy={p.y} r="7" fill="var(--olive-deep)" />
          <text
            x={p.x}
            y={p.y - 24}
            textAnchor="middle"
            fontSize="15"
            fontWeight="500"
            fill="var(--ink)"
            fontFamily="var(--font-mono)" letterSpacing="1.5"
          >
            {p.label.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function DeliveryPoints() {
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <NcrMap />
        <p className="mono mt-3 text-ink-2">Schematic, not to scale</p>
      </div>
      <div className="lg:col-span-7">
        <ul className="border-b border-line">
          {DELIVERY_POINTS.map((d, i) => (
            <li key={d.city} className="hairline-row grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
              <span className="mono tabular text-olive sm:col-span-1 sm:pt-1.5">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="sm:col-span-4">{d.city}</h3>
              <div className="sm:col-span-7">
                <p className="mono text-ink">{d.facility}</p>
                <p className="mt-2 text-[0.9375rem] text-ink-2">{d.line}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-2">Delivery point and window are confirmed per indent.</p>
      </div>
    </div>
  );
}
