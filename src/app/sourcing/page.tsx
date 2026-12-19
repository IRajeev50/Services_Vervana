import { Check } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/blocks/page-hero";
import { SectionHeading } from "@/components/blocks/section-heading";
import { CtaBand } from "@/components/blocks/cta-band";
import { ShotImage } from "@/components/blocks/shot-image";
import { SHOTS } from "@/content/images";

export const metadata = pageMetadata({
  title: "Sourcing — Azadpur Mandi & Growing-Region Partners — Vervana",
  description:
    "Sourced every morning at Azadpur mandi through its licensed trader channel, and directly from FPOs, FPCs and growers in India's growing belts.",
  path: "/sourcing",
});

// Note: the brief's superlative description of Azadpur was dropped (rule 4: no superlatives).
const CHANNELS = [
  {
    title: "Azadpur mandi",
    body: "Delhi's wholesale fruit and vegetable market. We buy through its licensed trader channel — no mandi bypass.",
  },
  {
    title: "Growing-region partners",
    body: "Direct buying from FPOs, FPCs and growers in apple, citrus, guava and tropical belts.",
  },
];

const REGIONS = [
  { crop: "Apples", where: "Himachal Pradesh, Jammu & Kashmir" },
  { crop: "Citrus", where: "Nagpur and Maharashtra" },
  { crop: "Guava and tropical", where: "Uttar Pradesh, Bihar, Maharashtra" },
  { crop: "Exotics and imports", where: "national wholesale markets" },
];

const OFFER = [
  "Offtake against a daily plan",
  "Grading and packing support",
  "Packaging to platform specification",
  "Payment on agreed terms",
];

export default function SourcingPage() {
  return (
    <>
      <PageHero
        eyebrow="Sourcing"
        title="Sourced every morning."
        intro="Our chain starts at Azadpur and in the growing belts. Both are checked daily, because freshness is a buying decision before it is a packing decision."
      />

      <section className="section" aria-labelledby="how-title">
        <div className="container-site">
          <SectionHeading id="how-title" eyebrow="How we source" title="Two channels, one standard." />
          <ShotImage shot={SHOTS.mandiCrates} label="Market crates" sizes="(min-width: 1440px) 1248px, 100vw" className="mb-12 rounded-[8px]" />
          <ul className="grid gap-6 md:grid-cols-2">
            {CHANNELS.map((c) => (
              <li key={c.title} className="card p-6 md:p-8">
                <h3 className="text-ink">{c.title}</h3>
                <p className="mt-3 text-ink-2">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-surface-2" aria-labelledby="regions-title">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
          <SectionHeading id="regions-title" title="Growing regions." />
          <dl className="grid gap-x-10">
            {REGIONS.map((r) => (
              <div key={r.crop} className="border-t border-line py-5">
                <dt className="font-display text-xl font-medium text-ink">{r.crop}</dt>
                <dd className="mt-1 text-ink-2">{r.where}</dd>
              </div>
            ))}
          </dl>
          </div>
          <div className="lg:col-span-6">
            <ShotImage shot={SHOTS.farmGate} label="Orchard crates" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          </div>
        </div>
      </section>

      <section id="partners" className="section" aria-labelledby="programme-title">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="programme-title"
              eyebrow="Partner programme"
              title="For FPOs, FPCs and aggregators."
              intro={<p className="font-display text-xl font-medium text-olive">Open for more, working with a few.</p>}
            />
          </div>
          <div className="lg:col-span-7">
            <h3 className="text-ink">What we offer</h3>
            <ul className="mt-5 space-y-3">
              {OFFER.map((o) => (
                <li key={o} className="flex items-center gap-3 text-lg">
                  <Check aria-hidden="true" className="size-5 shrink-0 text-olive" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-surface-2" aria-labelledby="traders-title">
        <div className="container-site">
          <SectionHeading
            id="traders-title"
            title="Traders."
            intro={
              <p className="text-lg text-ink/85">
                We buy through Azadpur&apos;s licensed trader channel. Relationships there are long, and they
                are part of our quality control.
              </p>
            }
            className="mb-0 md:mb-0"
          />
        </div>
      </section>

      <CtaBand title="Start a supply conversation." location="sourcing_cta" />
    </>
  );
}
