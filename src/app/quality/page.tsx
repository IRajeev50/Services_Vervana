import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/blocks/page-hero";
import { SectionHeading } from "@/components/blocks/section-heading";
import { QualityGates } from "@/components/blocks/quality-gates";
import { CtaBand } from "@/components/blocks/cta-band";
import { ShotImage } from "@/components/blocks/shot-image";
import { SHOTS } from "@/content/images";

export const metadata = pageMetadata({
  title: "Quality & Compliance — Grading, Packing, GRN — Vervana",
  description:
    "Three quality gates — graded at source, checked at pack, accepted at your gate — with lot traceability, platform labelling and debit-note rejections.",
  path: "/quality",
});

const BLOCKS = [
  {
    id: "labelling",
    title: "Labelling and packing",
    body: "UPC, best-before, net weight, pack date. Labels are printed to your platform's template, not ours.",
  },
  {
    id: "traceability",
    title: "Traceability",
    body: "Every lot carries its purchase date, source, pack date and dispatch date. If a line is questioned, we can trace it back to the crate.",
  },
  {
    id: "compliance",
    title: "Compliance",
    body: "FSSAI-registered. GST-registered. Tax invoice and e-way bill with every dispatch where applicable.",
  },
  {
    id: "rejection",
    title: "Rejection and short supply",
    body: "Rejections and shortfalls are recorded on a debit note against the GRN. No dispute, no chase.",
  },
];

export default function QualityPage() {
  return (
    <>
      <PageHero eyebrow="Quality" title="Quality is a process, not a promise." />

      <section className="section" aria-labelledby="gates-title">
        <div className="container-site">
          <div className="mb-16 grid items-end gap-12 lg:grid-cols-12">
            <SectionHeading id="gates-title" eyebrow="Three gates" title="Quality in three gates." className="mb-0 md:mb-0 lg:col-span-7" />
            <ShotImage shot={SHOTS.gradingTable} label="Grading" sizes="(min-width: 1024px) 30vw, 100vw" className="rounded-[8px] lg:col-span-4 lg:col-start-9" />
          </div>
          <QualityGates expanded />
        </div>
      </section>

      <section className="section bg-surface-2">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {BLOCKS.map((b) => (
            <section key={b.id} aria-labelledby={`${b.id}-title`} className="card p-6 md:p-8">
              <h2 id={`${b.id}-title`} className="text-[1.75rem] text-ink">
                {b.title}
              </h2>
              <p className="mt-4 text-ink/85">{b.body}</p>
            </section>
          ))}
        </div>
      </section>

      <CtaBand title="Start a supply conversation." location="quality_cta" />
    </>
  );
}
