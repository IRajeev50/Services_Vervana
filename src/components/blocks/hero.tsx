import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SHOTS } from "@/content/images";
import { Plate } from "./editorial-image";

const PROOF = [
  { label: "Indent", value: "~1:00 AM, SKU-wise" },
  { label: "Sourcing", value: "Azadpur and growing regions" },
  { label: "Dispatch", value: "Same day, to your CPC" },
  { label: "Payment", value: "~7 days, against GRN" },
];

/** Editorial hero: headline, lede and action, then a full-bleed market plate, then the proof row. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="container-site hero-stagger pb-10 pt-10 md:pb-14 md:pt-16">
        <p className="eyebrow mb-6">Fresh produce supply · Delhi NCR</p>
        <h1 id="hero-title" className="max-w-[16ch] text-ink">
          Farm gate to your dock. Graded, packed, on indent.
        </h1>
        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end">
          <p className="text-lead text-ink-2 lg:col-span-7">
            Vervana supplies fresh fruits and vegetables to quick-commerce platforms and institutional
            kitchens in Delhi NCR — sourced every morning, graded to your spec, packed under your
            barcode, and delivered against your indent with clean paperwork.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-5 lg:justify-end">
            <Button asChild size="lg">
              <Link href="/contact" data-event="cta_click" data-location="hero" data-label="Start a supply conversation">
                Start a supply conversation
              </Link>
            </Button>
            <Link
              href="/how-we-work"
              data-event="cta_click"
              data-location="hero"
              data-label="See how we work"
              className="text-link inline-flex min-h-11 items-center gap-1.5"
            >
              See how we work <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      <Plate shot={SHOTS.mandiCrates} caption="Produce crates at a wholesale market" priority position="50% 45%" />

      <div className="mt-10 border-y border-line">
        <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
          {PROOF.map((p, i) => (
            <div
              key={p.label}
              className={`py-6 ${i % 2 === 1 ? "border-l border-line pl-6" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
            >
              <dt className="mono text-olive">{p.label}</dt>
              <dd className="mt-2 text-small text-ink">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
