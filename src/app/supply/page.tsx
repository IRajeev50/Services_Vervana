import { pageMetadata } from "@/lib/seo";
import { CATEGORIES } from "@/content/supply";
import { ldString, supplyItemListJsonLd } from "@/lib/jsonld";
import { PageHero } from "@/components/blocks/page-hero";
import { SectionHeading } from "@/components/blocks/section-heading";
import { SkuTable } from "@/components/blocks/sku-table";
import { CtaBand } from "@/components/blocks/cta-band";
import { HeroVisual } from "@/components/blocks/hero-visual";
import { Inset } from "@/components/blocks/editorial-image";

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
        aside={<div className="hero-media"><HeroVisual /></div>}
      />
      <div className="sticky top-[64px] z-30 border-b border-line bg-bg xl:top-[76px]">
        <nav aria-label="Categories" className="container-site">
          <ul className="-mx-6 flex gap-2 overflow-x-auto px-6 py-3 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-line bg-surface px-4 text-small hover:border-olive"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="section">
        <div className="container-site space-y-16 md:space-y-20">
          {CATEGORIES.map((c) => (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="grid gap-6 lg:grid-cols-12 lg:gap-12">
              {c.photo && (
                <Inset
                  shot={c.photo}
                  ratio="landscape"
                  sizes="(min-width: 1024px) 22vw, 100vw"
                  className="hidden lg:col-span-3 lg:block lg:self-start lg:sticky lg:top-[160px]"
                />
              )}
              <div className="lg:col-span-9">
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h2 id={`${c.id}-title`} className="text-ink">
                  {c.name}
                </h2>
                <p className="tabular shrink-0 text-small text-ink-2">
                  {c.skus.length} SKU{c.skus.length === 1 ? "" : "s"}
                </p>
              </div>
              <SkuTable category={c} />
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="section bg-surface-2" aria-labelledby="grades-title">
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
            <li className="border-t border-line-strong pt-6">
              <h3 className="text-ink">A grade</h3>
              <p className="mt-3 text-ink-2">Retail and platform shelf standard.</p>
            </li>
            <li className="border-t border-line-strong pt-6">
              <h3 className="text-ink">B grade</h3>
              <p className="mt-3 text-ink-2">Volume, processing and price-led programmes.</p>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand title="Send us your indent format." location="supply_cta" from="/supply" />
    </>
  );
}
