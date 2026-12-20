import { pageMetadata } from "@/lib/seo";
import { DAILY_LINE } from "@/content/process";
import { PACK_FORMATS } from "@/content/supply";
import { PageHero } from "@/components/blocks/page-hero";
import { SectionHeading } from "@/components/blocks/section-heading";
import { ProcessTimeline } from "@/components/blocks/process-timeline";
import { ArcTimeline } from "@/components/blocks/arc-timeline";
import { CtaBand } from "@/components/blocks/cta-band";
import { SHOTS } from "@/content/images";

export const metadata = pageMetadata({
  title: "How We Supply Quick Commerce — Demand to Delivery — Vervana",
  description:
    "How Vervana supplies quick-commerce platforms: regular demand in, sourcing against it, quality inventory held to platform norms, delivery at the right time and place as per platform SOPs.",
  path: "/how-we-work",
});

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="From demand to delivery."
        intro="The quick-commerce platforms we work with send us regular demand. We source to it, keep quality inventory to their norms, and deliver at the right time and place, as per their SOPs."
        inset={SHOTS.packLine}
        caption="A crate of lettuce"
      />

      <section className="section lg:py-0" aria-labelledby="timeline-title">
        <h2 id="timeline-title" className="sr-only">
          The daily line
        </h2>
        <ArcTimeline
          steps={DAILY_LINE}
          fallback={
            <div className="container-site">
              <ProcessTimeline steps={DAILY_LINE} label="How supply works, step by step" />
            </div>
          }
        />
      </section>

      <section className="section bg-surface-2" aria-labelledby="packs-title">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading id="sop-title" title="As per your SOPs." className="mb-8 md:mb-8" />
            <p className="prose-width text-ink-2">
              Every platform runs its own receiving rules. We follow them: pack, label, barcode, delivery
              window and location are set by your SOP, not ours.
            </p>
          </div>
          <div>
            <SectionHeading id="packs-title" title="Pack formats." className="mb-8 md:mb-8" />
            <ul className="flex flex-wrap gap-2" aria-labelledby="packs-title">
              {PACK_FORMATS.map((p) => (
                <li key={p} className="rounded-full border border-line bg-surface px-4 py-2 text-small">
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-ink-2">Pack, label and barcode are set to your platform&apos;s specification.</p>
          </div>
        </div>
      </section>

      <CtaBand title="Start a supply conversation." location="how_we_work_cta" from="/how-we-work" />
    </>
  );
}
