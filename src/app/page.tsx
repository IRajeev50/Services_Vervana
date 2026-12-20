import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { SHOW_STATS } from "@/content/site";
import { HOME_STEPS } from "@/content/process";
import { ProofRow } from "@/components/blocks/hero";
import { ScrollHero } from "@/components/blocks/scroll-hero";
import { BigMarquee } from "@/components/blocks/big-marquee";
import { StackSteps } from "@/components/blocks/stack-steps";
import { CategoryPanels } from "@/components/blocks/category-panels";
import { Plate } from "@/components/blocks/editorial-image";
import { SHOTS } from "@/content/images";
import { LogoStrip } from "@/components/blocks/logo-strip";
import { SectionHeading } from "@/components/blocks/section-heading";
import { NightDispatch } from "@/components/blocks/night-dispatch";
import { DeliveryPoints } from "@/components/blocks/delivery-points";
import { QualityGates } from "@/components/blocks/quality-gates";
import { StatsStrip } from "@/components/blocks/stats-strip";
import { AudienceTiles } from "@/components/blocks/audience-tiles";
import { LazyEnquiryForm } from "@/components/blocks/lazy-enquiry-form";

export const metadata = pageMetadata({
  title: "Fresh Fruit & Vegetable Supply, Delhi NCR — Vervana",
  description:
    "Fresh fruits and vegetables for quick-commerce platforms and institutional kitchens across Delhi NCR, Varanasi and Lucknow: sourced to demand, held to quality norms, delivered as per platform SOPs.",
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
      <ScrollHero />
      <ProofRow />

      <section aria-label="Platforms we work with" className="border-b border-line">
        <div className="container-site py-8">
          <LogoStrip />
        </div>
      </section>

      <BigMarquee words={["Sourced to demand", "Held to norms", "Right time, right place"]} className="text-ink" />

      <section className="section pt-0 md:pt-0" aria-labelledby="process-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)]">
              <SectionHeading
                id="process-title"
                eyebrow="How supply works"
                title="From demand to delivery."
                intro={
                  <p>
                    The quick-commerce platforms we work with send regular demand. We source to it, keep
                    quality inventory to their norms, and deliver as per their SOPs.
                  </p>
                }
                className="mb-0 md:mb-0"
              />
              <MoreLink href="/how-we-work">How we work</MoreLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <StackSteps steps={HOME_STEPS} label="From demand to delivery: four steps" />
          </div>
        </div>
      </section>

      <Plate shot={SHOTS.mandiCrates} caption="Produce crates at a wholesale market" position="50% 45%" />

      <section className="section" aria-labelledby="supply-title">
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
        </div>
        <CategoryPanels />
        <div className="container-site">
          <MoreLink href="/supply">See the full range</MoreLink>
        </div>
      </section>

      <NightDispatch />

      <section className="section" aria-labelledby="delivery-title">
        <div className="container-site">
          <SectionHeading id="delivery-title" eyebrow="Delivery" title="Delivering across Delhi NCR, Varanasi and Lucknow." />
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
