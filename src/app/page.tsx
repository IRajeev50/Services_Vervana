import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { SHOW_STATS } from "@/content/site";
import { HOME_STEPS } from "@/content/process";
import { Hero } from "@/components/blocks/hero";
import { LogoStrip } from "@/components/blocks/logo-strip";
import { SectionHeading } from "@/components/blocks/section-heading";
import { ProcessTimeline } from "@/components/blocks/process-timeline";
import { IndentCard } from "@/components/blocks/indent-card";
import { NightDispatch } from "@/components/blocks/night-dispatch";
import { CategoryGrid } from "@/components/blocks/category-grid";
import { DeliveryPoints } from "@/components/blocks/delivery-points";
import { QualityGates } from "@/components/blocks/quality-gates";
import { StatsStrip } from "@/components/blocks/stats-strip";
import { AudienceTiles } from "@/components/blocks/audience-tiles";
import { LazyEnquiryForm } from "@/components/blocks/lazy-enquiry-form";

export const metadata = pageMetadata({
  title: "Fresh Fruit & Vegetable Supply, Delhi NCR — Vervana",
  description:
    "Graded, packed fresh fruits and vegetables for quick-commerce platforms and institutional kitchens in Delhi NCR, delivered against your daily indent.",
  path: "/",
});

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-link mt-12 inline-flex min-h-11 items-center gap-1.5">
      {children} <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      <section aria-label="Platforms we work with" className="border-b border-line">
        <div className="container-site py-8">
          <LogoStrip />
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="container-site">
          <div className="mb-16 grid items-center gap-12 lg:mb-24 lg:grid-cols-12">
            <SectionHeading
              id="process-title"
              eyebrow="The daily line"
              title="From indent to payment in one day."
              className="mb-0 md:mb-0 lg:col-span-6"
            />
            <IndentCard className="lg:col-span-5 lg:col-start-8" />
          </div>
          <ProcessTimeline steps={HOME_STEPS} label="From indent to payment: six steps" />
          <MoreLink href="/how-we-work">Full process</MoreLink>
        </div>
      </section>

      <section className="section border-t border-line bg-surface-2" aria-labelledby="supply-title">
        <div className="container-site">
          <SectionHeading
            id="supply-title"
            eyebrow="The range"
            title="Thirty-six SKUs. Your grades, your packs."
            intro={
              <p>
                Apples, guava, citrus, exotics and vegetables — in the pack formats your platform runs,
                graded to the spec your category team signs off.
              </p>
            }
          />
          <CategoryGrid />
          <MoreLink href="/supply">See the full range</MoreLink>
        </div>
      </section>

      <section className="section border-t border-line" aria-labelledby="delivery-title">
        <div className="container-site">
          <SectionHeading id="delivery-title" eyebrow="Delivery" title="Three delivery points across Delhi NCR." />
          <DeliveryPoints />
        </div>
      </section>

      <section className="section border-t border-line bg-surface-2" aria-labelledby="quality-title">
        <div className="container-site">
          <SectionHeading id="quality-title" eyebrow="Quality" title="Quality in three gates." />
          <QualityGates />
          <MoreLink href="/quality">How we handle quality</MoreLink>
        </div>
      </section>

      <NightDispatch />

      {SHOW_STATS && (
        <section className="section" aria-label="By the numbers">
          <div className="container-site">
            <StatsStrip />
          </div>
        </section>
      )}

      <section className="section border-t border-line" aria-labelledby="audience-title">
        <div className="container-site">
          <SectionHeading id="audience-title" eyebrow="Buyers" title="Who we work with." />
          <AudienceTiles />
        </div>
      </section>

      <section className="section border-t border-line bg-surface-2" aria-labelledby="enquiry-title">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="enquiry-title"
              eyebrow="Contact"
              title="Start a supply conversation."
              intro={<p>Tell us what you buy and where you deliver. We reply within one working day.</p>}
            />
          </div>
          <div className="lg:col-span-7">
            <LazyEnquiryForm idPrefix="home" />
          </div>
        </div>
      </section>
    </>
  );
}
