import { ScanLine, ShieldCheck, Sprout } from "lucide-react";
import { QUALITY_GATES } from "@/content/process";

const ICONS = [Sprout, ScanLine, ShieldCheck];

export function QualityGates({ expanded = false }: { expanded?: boolean }) {
  return (
    <ol className="grid gap-6 md:grid-cols-3">
      {QUALITY_GATES.map((g, i) => {
        const Icon = ICONS[i];
        return (
          <li key={g.title} className="card p-6 md:p-8">
            <div className="flex items-center justify-between">
              <span className="tabular font-display text-4xl font-semibold text-leaf" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Icon aria-hidden="true" className="size-6 text-leaf" />
            </div>
            <h3 className="mt-6">
              <span className="sr-only">Gate {i + 1}: </span>
              {g.title}
            </h3>
            <p className="mt-3 text-muted">{g.body}</p>
            {expanded && <p className="mt-3 border-t border-line pt-3 text-ink/85">{g.extra}</p>}
          </li>
        );
      })}
    </ol>
  );
}
