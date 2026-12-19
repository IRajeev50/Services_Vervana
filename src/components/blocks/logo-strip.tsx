import { PLATFORMS } from "@/content/site";
import { cn } from "@/lib/utils";

export function LogoStrip({ height = 24, className }: { height?: number; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-10 gap-y-4", className)}>
      <p className="eyebrow text-muted">Working with</p>
      <ul className="flex items-center gap-10">
        {PLATFORMS.map((p) => (
          <li key={p.name}>
            {/* Plain <img>: SVG logos need no optimisation, and this keeps next/image JS off pages without photos. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
              src={p.logo}
              alt={p.name}
              width={Math.round((p.width * height) / p.height)}
              height={height}
              className="w-auto opacity-80 grayscale"
              style={{ height }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
