import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/content/supply";

/** Editorial range grid: 4:5 photo, name, count. The whole tile is one link. */
export function CategoryGrid() {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {CATEGORIES.map((c, i) => (
        <li key={c.id}>
          <Link href={`/supply#${c.id}`} className="group flex h-full flex-col">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[8px] bg-surface-2">
              {c.photo?.src && (
                <Image
                  src={c.photo.src}
                  alt={c.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  quality={72}
                  placeholder={c.photo.blurDataURL ? "blur" : "empty"}
                  blurDataURL={c.photo.blurDataURL}
                  className="object-cover transition-transform duration-[480ms] ease-[var(--ease)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              )}
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <h3 className="group-hover:text-olive-deep">{c.name}</h3>
              <span className="mono tabular text-ink-2">
                {String(i + 1).padStart(2, "0")} · {c.skus.length} SKU{c.skus.length === 1 ? "" : "s"}
              </span>
            </div>
            <p className="mt-3 text-small text-ink-2">{c.homeChips.join(" · ")}</p>
            <span className="text-link mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 pt-3">
              View SKUs <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
