import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/blocks/page-hero";
import { SectionHeading } from "@/components/blocks/section-heading";
import { CtaBand } from "@/components/blocks/cta-band";
import { ShotImage } from "@/components/blocks/shot-image";
import { SHOTS } from "@/content/images";

export const metadata = pageMetadata({
  title: "About Vervana Services Private Limited",
  description:
    "A Delhi NCR fresh produce supply company, incorporated in January 2026. We buy, grade, pack and deliver fruits and vegetables against the indent.",
  path: "/about",
});

const CREDENTIALS = ["DPIIT-recognised", "GST-registered", "FSSAI-registered", "Delhi NCR"];

const MILESTONES = [
  { when: "Sep 2026", what: "First platform indent" },
  { when: "Oct 2026", what: "Noida CPC line added" },
  { when: "Nov 2026", what: "Range extended to vegetables" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="A supply business built on daily discipline." />

      <section className="section" aria-label="Our story">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
          <div className="prose-width space-y-6 text-lg text-ink/85">
            <p>
              Vervana Services Private Limited is a Delhi NCR fresh produce supply company, incorporated in
              January 2026. We buy, grade, pack and deliver fruits and vegetables for quick-commerce
              platforms and institutional kitchens.
            </p>
            <p>
              Our fresh produce brand is TriDesi. Our technology arm builds V-AI, a freshness-intelligence
              system that scores produce condition and risk inside warehouses.
            </p>
            <p>
              We are a small team — two founders and a ground operations crew — and we run on the same rule
              every day: buy against the indent, grade to the spec, deliver on time.
            </p>
          </div>
          <ul className="mt-12 flex flex-wrap gap-3" aria-label="Credentials">
            {CREDENTIALS.map((c) => (
              <li key={c} className="rounded-full border border-line bg-surface px-4 py-2 font-medium text-ink">
                {c}
              </li>
            ))}
          </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ShotImage shot={SHOTS.heroProduce} label="Apple" sizes="(min-width: 1024px) 30vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="section bg-surface-2" aria-labelledby="milestones-title">
        <div className="container-site">
          <SectionHeading id="milestones-title" title="Milestones." />
          <ol className="grid gap-6 md:grid-cols-3">
            {MILESTONES.map((m) => (
              <li key={m.when} className="border-t-2 border-olive pt-5">
                <p className="tabular font-display text-2xl font-medium text-ink">{m.when}</p>
                <p className="mt-2 text-ink/85">{m.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Start a supply conversation." location="about_cta" />
    </>
  );
}
