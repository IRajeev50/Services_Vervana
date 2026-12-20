import { DELIVERY_REGIONS } from "@/content/process";

/**
 * Schematic map of the cities we supply today: Delhi NCR, Varanasi, Lucknow.
 * Not to scale; relative positions are indicative only.
 */
function RegionMap() {
  const pts = [
    { x: 96, y: 78, label: "Delhi NCR", anchor: "start" as const, dx: 18 },
    { x: 236, y: 150, label: "Lucknow", anchor: "middle" as const, dx: 0 },
    { x: 318, y: 196, label: "Varanasi", anchor: "middle" as const, dx: 0 },
  ];
  return (
    <svg viewBox="0 0 400 260" role="img" aria-labelledby="region-map-title" className="h-auto w-full">
      <title id="region-map-title">Schematic map showing the cities we supply: Delhi NCR, Lucknow and Varanasi</title>
      <rect x="0" y="0" width="400" height="260" rx="16" fill="var(--surface)" stroke="var(--border)" />
      {/* Yamuna and Ganga, schematic */}
      <path d="M92 10 C 100 70, 120 120, 170 170 S 240 240, 260 252" fill="none" stroke="var(--border)" strokeWidth="8" strokeLinecap="round" />
      <path d="M150 20 C 190 80, 250 120, 300 170 S 360 220, 392 236" fill="none" stroke="var(--border)" strokeWidth="8" strokeLinecap="round" />
      {/* supply route */}
      <path
        d={`M${pts[0].x} ${pts[0].y} L ${pts[1].x} ${pts[1].y} L ${pts[2].x} ${pts[2].y}`}
        fill="none"
        stroke="var(--olive)"
        strokeOpacity="0.5"
        strokeDasharray="4 6"
        strokeWidth="2"
      />
      {pts.map((p) => (
        <g key={p.label}>
          <circle cx={p.x} cy={p.y} r="16" fill="var(--olive)" fillOpacity="0.14" />
          <circle cx={p.x} cy={p.y} r="7" fill="var(--olive-deep)" />
          <text
            x={p.x + p.dx}
            y={p.dx ? p.y + 5 : p.y - 24}
            textAnchor={p.anchor}
            fontSize="15"
            fontWeight="500"
            fill="var(--ink)"
            fontFamily="var(--font-mono)"
            letterSpacing="1.5"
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
        <RegionMap />
        <p className="mono mt-3 text-ink-2">Schematic, not to scale</p>
      </div>
      <div className="lg:col-span-7">
        <ul className="border-b border-line">
          {DELIVERY_REGIONS.map((d, i) => (
            <li key={d.city} className="hairline-row grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
              <span className="mono tabular text-olive sm:col-span-1 sm:pt-1.5">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="sm:col-span-4">{d.city}</h3>
              <div className="sm:col-span-7">
                <p className="mono text-ink">{d.region}</p>
                <p className="mt-2 text-small text-ink-2">{d.line}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-small text-ink-2">Delivery timing and location follow each platform&apos;s SOPs.</p>
      </div>
    </div>
  );
}
