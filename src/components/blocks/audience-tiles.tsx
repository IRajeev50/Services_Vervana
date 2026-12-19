import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUDIENCES } from "@/content/site";

/** Buyer types as hairline rows. No quotes or logos (no permission-backed content yet). */
export function AudienceTiles() {
  return (
    <ul className="border-b border-line">
      {AUDIENCES.map((a, i) => (
        <li key={a.title} className="hairline-row hover:bg-surface-2">
          <Link
            href={a.href}
            className="group grid gap-2 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
            aria-label={`${a.title}: talk to us`}
          >
            <span className="mono tabular text-olive md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-display text-[1.5rem] leading-tight tracking-[-0.02em] md:col-span-5 md:text-[1.75rem]">
              {a.title}
            </span>
            <span className="text-ink-2 md:col-span-5">{a.body}</span>
            <ArrowRight
              aria-hidden="true"
              className="hidden size-5 text-olive transition-transform duration-[240ms] group-hover:translate-x-1 md:col-span-1 md:block md:justify-self-end motion-reduce:transition-none"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
