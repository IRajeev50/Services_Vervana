import type { Shot } from "@/content/images";
import { Inset, Plate } from "./editorial-image";

/**
 * Inner-page hero. Three editorial layouts:
 * - text only (no media)
 * - plate: full-bleed photo under the title
 * - inset / aside: title left, portrait photo (or any node) right
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  plate,
  inset,
  aside,
  caption,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  plate?: Shot;
  inset?: Shot;
  aside?: React.ReactNode;
  caption?: string;
}) {
  const side = inset || aside;
  const text = (
    <div className="hero-stagger">
      <p className="eyebrow mb-6">{eyebrow}</p>
      <h1 className="max-w-[16ch] text-ink">{title}</h1>
      {intro && <p className="prose-width mt-8 text-lead text-ink-2">{intro}</p>}
      {children}
    </div>
  );
  return (
    <section className={plate ? "pb-0 pt-10 md:pt-16" : "border-b border-line pb-16 pt-10 md:pb-24 md:pt-16"}>
      {side ? (
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">{text}</div>
          <div className="lg:col-span-4 lg:col-start-9">
            {inset ? <Inset shot={inset} caption={caption} priority sizes="(min-width: 1024px) 30vw, 100vw" /> : aside}
          </div>
        </div>
      ) : (
        <div className="container-site">{text}</div>
      )}
      {plate && (
        <div className="mt-12 border-b border-line pb-10 md:mt-16">
          <Plate shot={plate} caption={caption} priority />
        </div>
      )}
    </section>
  );
}
