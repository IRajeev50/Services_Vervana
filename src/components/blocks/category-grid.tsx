import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/content/supply";
import { MediaPlaceholder } from "./media-placeholder";

export function CategoryGrid() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {CATEGORIES.map((c) => (
        <li key={c.id} className="group card card-hover flex flex-col overflow-hidden hover:border-leaf">
          {/* TODO: client photo — category-{id}.jpg, 800×600 */}
          <MediaPlaceholder
            label={c.imageLabel}
            src={c.image}
            className="rounded-none"
            imgClassName="transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div className="flex flex-1 flex-col p-6">
            <h3>{c.name}</h3>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Example SKUs in ${c.name}`}>
              {c.homeChips.map((sku) => (
                <li key={sku} className="rounded-full border border-line bg-cream px-3 py-1 text-sm text-ink/85">
                  {sku}
                </li>
              ))}
            </ul>
            <Link
              href={`/supply#${c.id}`}
              className="text-link mt-auto inline-flex min-h-11 items-center gap-1 pt-5"
              aria-label={`View SKUs: ${c.name}`}
            >
              View SKUs <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
