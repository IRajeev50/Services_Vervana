import { QUALITY_GATES } from "@/content/process";

/** Three gates as hairline rows (not cards): mono number, name, copy. */
export function QualityGates({ expanded = false }: { expanded?: boolean }) {
  return (
    <ol className="border-b border-line">
      {QUALITY_GATES.map((g, i) => (
        <li
          key={g.title}
          className="hairline-row grid gap-3 py-8 hover:bg-surface-2 md:grid-cols-12 md:gap-8 md:py-10"
        >
          <span className="mono tabular text-olive md:col-span-1 md:pt-2">
            <span className="sr-only">Gate </span>
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-[1.5rem] md:col-span-4 md:text-[1.75rem]">{g.title}</h3>
          <div className="md:col-span-7">
            <p className="prose-width text-ink-2">{g.body}</p>
            {expanded && <p className="prose-width mt-3 text-ink">{g.extra}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
