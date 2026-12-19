import { Check } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { DAILY_LINE, DOCS, PAPERWORK } from "@/content/process";
import { PACK_FORMATS } from "@/content/supply";
import { PageHero } from "@/components/blocks/page-hero";
import { SectionHeading } from "@/components/blocks/section-heading";
import { ProcessTimeline } from "@/components/blocks/process-timeline";
import { ArcTimeline } from "@/components/blocks/arc-timeline";
import { RiskTable } from "@/components/blocks/risk-table";
import { CtaBand } from "@/components/blocks/cta-band";
import { SHOTS } from "@/content/images";

export const metadata = pageMetadata({
  title: "How We Supply Quick Commerce — Indent to GRN — Vervana",
  description:
    "How a day moves through Vervana's supply line: indent at 1 am, sourcing at Azadpur, grading, packing, PO, dispatch, GRN and payment.",
  path: "/how-we-work",
});

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="The daily line"
        title="One day, one indent, one GRN."
        intro="Every morning starts the night before. This is exactly how a day moves through our chain — and where the risk sits."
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
              <ProcessTimeline steps={DAILY_LINE} label="The daily line, step by step" />
            </div>
          }
        />
      </section>

      <section className="section bg-surface-2" aria-labelledby="docs-title">
        <div className="container-site">
          <SectionHeading id="docs-title" title="Indent, PO, GRN." />
          <ul className="grid gap-6 md:grid-cols-3">
            {DOCS.map((d) => (
              <li key={d.title} className="border-t border-line-strong pt-6">
                <h3 className="text-ink">{d.title}</h3>
                <p className="mt-3 text-ink-2">{d.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 rounded-[8px] border-l-4 border-olive bg-surface px-6 py-5 font-medium">
            If a PO line is cut, the stock moves through our own channel. You carry no liability.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="moves-title">
        <div className="container-site">
          <SectionHeading id="moves-title" title="When a line moves." />
          <RiskTable />
        </div>
      </section>

      <section className="section bg-surface-2">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading id="inbox-title" title="What lands in your inbox." className="mb-8 md:mb-8" />
            <ul className="space-y-3" aria-labelledby="inbox-title">
              {PAPERWORK.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <Check aria-hidden="true" className="size-5 shrink-0 text-olive" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-medium text-ink">Your accounts team has nothing to chase.</p>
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
