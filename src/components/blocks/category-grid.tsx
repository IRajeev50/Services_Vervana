import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/content/supply";
import { MediaPlaceholder } from "./media-placeholder";

export function CategoryGrid() {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {CATEGORIES.map((c, i) => (
        <li key={c.id} className="group flex flex-col">
          <MediaPlaceholder
            label={c.imageLabel}
            src={c.photo?.src}
            alt={c.photo?.alt}
            blurDataURL={c.photo?.blurDataURL}
            width={c.photo?.width ?? 800}
            height={c.photo?.height ?? 600}
            className="rounded-[8px]"
            imgClassName="transition-transform duration-[480ms] ease-[var(--ease)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-line pb-3">
            <h3>{c.name}</h3>
            <span className="mono tabular text-ink-2">
              {String(i + 1).padStart(2, "0")} · {c.skus.length} SKU{c.skus.length === 1 ? "" : "s"}
            </span>
          </div>
          <p className="mt-3 text-[0.9375rem] text-ink-2">{c.homeChips.join(" · ")}</p>
          <Link
            href={`/supply#${c.id}`}
            className="text-link mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 pt-3"
            aria-label={`View SKUs: ${c.name}`}
          >
            View SKUs <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
