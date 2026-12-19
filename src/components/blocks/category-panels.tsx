import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/content/supply";
import { cn } from "@/lib/utils";

/**
 * The range as stacking colour panels, one per category. Each panel carries its
 * produce colour (see DESIGN.md, Category colours); text colours are AA on each.
 * From 768px the panels stick under the header and stack as you scroll.
 */
export const CATEGORY_TONES: Record<string, { bg: string; fg: string; muted: string; rule: string }> = {
  apples: { bg: "#7A1E17", fg: "#FDF9F1", muted: "#EAD9C4", rule: "rgba(253,249,241,.22)" },
  guava: { bg: "#C9D27A", fg: "#302619", muted: "#4A3D2E", rule: "rgba(48,38,25,.2)" },
  citrus: { bg: "#E89A3C", fg: "#302619", muted: "#4A3D2E", rule: "rgba(48,38,25,.22)" },
  exotics: { bg: "#7D1D4F", fg: "#FDF9F1", muted: "#EAD9C4", rule: "rgba(253,249,241,.22)" },
  vegetables: { bg: "#1F4D3A", fg: "#FDF9F1", muted: "#EAD9C4", rule: "rgba(253,249,241,.22)" },
  seasonal: { bg: "#F2C7B5", fg: "#302619", muted: "#4A3D2E", rule: "rgba(48,38,25,.2)" },
};

export function CategoryPanels() {
  return (
    <ol className="container-site grid gap-4 md:gap-0">
      {CATEGORIES.map((c, i) => {
        const t = CATEGORY_TONES[c.id] ?? CATEGORY_TONES.apples;
        return (
          <li
            key={c.id}
            className="md:sticky"
            style={{ top: `calc(var(--header-h) + ${i * 14}px)`, zIndex: i + 1 }}
          >
            <article
              aria-labelledby={`panel-${c.id}`}
              className="grid gap-8 overflow-hidden rounded-[16px] p-6 md:mb-6 md:min-h-[min(78svh,720px)] md:grid-cols-12 md:gap-10 md:p-10 lg:p-14"
              style={{ background: t.bg, color: t.fg }}
            >
              <div className="flex flex-col md:col-span-7">
                <p className="mono tabular" style={{ color: t.muted }}>
                  {String(i + 1).padStart(2, "0")} / {String(CATEGORIES.length).padStart(2, "0")} · {c.kind === "fruit" ? "Fruit" : "Vegetables"}
                </p>
                <h3
                  id={`panel-${c.id}`}
                  className="mt-4 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.03em]"
                  style={{ color: t.fg }}
                >
                  {c.name}
                </h3>
                <ul className="mt-8 grid max-w-xl grid-cols-1 sm:grid-cols-2" aria-label={`${c.name} SKUs`}>
                  {c.skus.map((s, k) => (
                    <li key={s} className="flex items-baseline gap-3 border-t py-2.5" style={{ borderColor: t.rule }}>
                      <span className="mono tabular" style={{ color: t.muted }}>
                        {String(k + 1).padStart(2, "0")}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/supply#${c.id}`}
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 pt-8 font-medium underline underline-offset-[5px]"
                  style={{ color: t.fg }}
                  aria-label={`Grades and packs: ${c.name}`}
                >
                  Grades and packs <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
              {c.photo?.src && (
                <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[8px] md:col-span-5 md:block md:aspect-auto">
                  <Image
                    src={c.photo.src}
                    alt={c.photo.alt}
                    fill
                    sizes="(min-width: 768px) 38vw, 100vw"
                    quality={72}
                    placeholder={c.photo.blurDataURL ? "blur" : "empty"}
                    blurDataURL={c.photo.blurDataURL}
                    className={cn("object-cover")}
                  />
                </div>
              )}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
