import { cn } from "@/lib/utils";

/**
 * Shot 10: the indent as a live UI element, not a photograph.
 * Example values use only copy from the brief; it is labelled Illustrative.
 */
const ROWS: [string, string][] = [
  ["SKU", "Shimla Apple"],
  ["Category", "Apples & pome"],
  ["Grade", "A · size, colour, firmness, defects"],
  ["Pack", "1 kg net · UPC, best-before"],
  ["Deliver to", "CPC, Dadri"],
  ["Window", "Confirmed per indent"],
  ["Lot", "Purchase date · source · pack date"],
];

const STAGES = ["Indent", "PO", "GRN"] as const;

export function IndentCard({ className }: { className?: string }) {
  return (
    <figure
      className={cn("rounded-[8px] border border-line bg-surface shadow-[var(--shadow-lift)]", className)}
      aria-label="Example indent line, illustrative"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-6 py-4">
        <p className="mono whitespace-nowrap text-ink">Indent line</p>
        <p className="mono tabular whitespace-nowrap text-ink-2">Received ~01:00 AM</p>
      </div>
      <dl className="px-6">
        {ROWS.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-3 last:border-b-0">
            <dt className="mono pt-[3px] text-ink-2">{k}</dt>
            <dd className="text-small text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-4">
        <ol className="flex items-center gap-2" aria-label="Status">
          {STAGES.map((s, i) => (
            <li key={s} className="flex items-center gap-2">
              <span
                className={cn(
                  "mono rounded-full border px-2.5 py-1",
                  i === 0 ? "border-rust-deep bg-rust-deep text-bg" : "border-line-strong text-ink-2",
                )}
                aria-current={i === 0 ? "step" : undefined}
              >
                {s}
              </span>
              {i < STAGES.length - 1 && <span aria-hidden="true" className="h-px w-4 bg-line-strong" />}
            </li>
          ))}
        </ol>
        <figcaption className="mono text-ink-2">Illustrative</figcaption>
      </div>
    </figure>
  );
}
