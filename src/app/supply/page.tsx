import { pageMetadata } from "@/lib/seo";
import { CATEGORIES } from "@/content/supply";
import { ldString, supplyItemListJsonLd } from "@/lib/jsonld";
import { PageHero } from "@/components/blocks/page-hero";
import { SectionHeading } from "@/components/blocks/section-heading";
import { SkuTable } from "@/components/blocks/sku-table";
import { CtaBand } from "@/components/blocks/cta-band";

export const metadata = pageMetadata({
  title: "Fruits & Vegetables We Supply — 36 SKUs — Vervana",
  description:
    "Thirty-six fruit and vegetable SKUs — apples, guava, citrus, exotics, vegetables and seasonal fruit — graded A or B to your spec and packed in your format.",
  path: "/supply",
});

export default function SupplyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldString(supplyItemListJsonLd()) }} />
      <PageHero
        eyebrow="The range"
        title="Thirty-six SKUs. Your grades, your packs."
        intro="Twenty-four fruits and twelve vegetables, in the formats your platform runs. The list moves with the season; availability is confirmed on every indent."
      >
        <nav aria-label="Categories" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-[0.9375rem] hover:border-leaf"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="section">
        <div className="container-site space-y-16 md:space-y-20">
          {CATEGORIES.map((c) => (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`}>
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h2 id={`${c.id}-title`} className="text-forest">
                  {c.name}
                </h2>
                <p className="tabular shrink-0 text-sm text-muted">
                  {c.skus.length} SKU{c.skus.length === 1 ? "" : "s"}
                </p>
              </div>
              <SkuTable category={c} />
            </section>
          ))}
        </div>
      </div>

      <section className="section bg-sand/60" aria-labelledby="grades-title">
        <div className="container-site">
          <SectionHeading
            id="grades-title"
            title="A grade and B grade, defined per SKU."
            intro={
              <p>
                Grade is not a mood. Each SKU carries its own parameters — size band, colour, firmness and
                how much defect is tolerated — agreed with your category team before the first indent.
              </p>
            }
          />
          <ul className="grid gap-6 md:grid-cols-2">
            <li className="card p-6 md:p-8">
              <h3 className="text-forest">A grade</h3>
              <p className="mt-3 text-muted">Retail and platform shelf standard.</p>
            </li>
            <li className="card p-6 md:p-8">
              <h3 className="text-forest">B grade</h3>
              <p className="mt-3 text-muted">Volume, processing and price-led programmes.</p>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand title="Send us your indent format." location="supply_cta" />
    </>
  );
}
