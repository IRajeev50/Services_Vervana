import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "./hero-visual";

const PROOF = [
  { label: "Indent", value: "~1:00 AM, SKU-wise" },
  { label: "Sourcing", value: "Azadpur and growing regions" },
  { label: "Dispatch", value: "Same day, to your CPC" },
  { label: "Payment", value: "~7 days, against GRN" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-site grid items-center gap-10 pb-12 pt-8 md:pb-16 lg:min-h-[calc(100svh-76px-104px)] lg:grid-cols-12 lg:gap-12 lg:pt-12">
        <div className="hero-stagger lg:col-span-6 xl:col-span-6">
          <p className="eyebrow mb-6">Fresh produce supply · Delhi NCR</p>
          <h1 id="hero-title" className="text-ink">
            Farm gate to your dock. Graded, packed, on indent.
          </h1>
          <p className="prose-width mt-8 text-lg text-ink-2">
            Vervana supplies fresh fruits and vegetables to quick-commerce platforms and institutional
            kitchens in Delhi NCR — sourced every morning, graded to your spec, packed under your
            barcode, and delivered against your indent with clean paperwork.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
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
        <div className="hero-media lg:col-span-6">
          <HeroVisual />
        </div>
      </div>
      <div className="border-t border-line">
        <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
          {PROOF.map((p, i) => (
            <div
              key={p.label}
              className={`py-6 ${i % 2 === 1 ? "pl-6 border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
            >
              <dt className="mono text-olive">{p.label}</dt>
              <dd className="mt-2 text-[0.9375rem] text-ink">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
