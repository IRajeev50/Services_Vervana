import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MediaPlaceholder } from "./media-placeholder";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-14 pt-6 md:pb-24 lg:pt-14">
      <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="hero-media lg:order-2 lg:col-span-6">
          {/* TODO: replace with client photo — hero-produce.jpg, 1600×1200, grading/packing, natural light. */}
          <MediaPlaceholder
            label="Hero photo: produce being graded"
            width={1600}
            height={1200}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="rounded-[var(--radius)]"
          />
        </div>
        <div className="hero-stagger lg:order-1 lg:col-span-6">
          <p className="eyebrow mb-4">Fresh produce supply · Delhi NCR</p>
          <h1 id="hero-title" className="text-forest">
            Farm gate to your dock. Graded, packed, on indent.
          </h1>
          <p className="prose-width mt-6 text-lg text-ink/85">
            Vervana supplies fresh fruits and vegetables to quick-commerce platforms and institutional
            kitchens in Delhi NCR — sourced every morning, graded to your spec, packed under your
            barcode, and delivered against your indent with clean paperwork.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact" data-event="cta_click" data-location="hero" data-label="Start a supply conversation">
                Start a supply conversation
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/how-we-work" data-event="cta_click" data-location="hero" data-label="See how we work">
                See how we work
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
