import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SHOTS } from "@/content/images";
import { Plate } from "./editorial-image";
import { Reveal } from "./reveal";

/**
 * The page's one dark section. A full-bleed night plate and one paragraph:
 * the step list lives in the daily line above, so it is not repeated here.
 */
export function NightDispatch() {
  return (
    <section className="dark-section pb-16 pt-16 md:pb-28 md:pt-28" aria-labelledby="night-title">
      <div className="container-site mb-12 grid gap-8 md:mb-16 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow mb-4 text-night-olive">The night before</p>
          <h2 id="night-title" className="max-w-[16ch] text-night-ink">
            Every morning starts the night before.
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-5">
          <p className="text-night-ink-2">
            The day&rsquo;s indent lands at about 1 am, SKU-wise. We buy against it at Azadpur and from
            growing-region partners, grade and pack it to your spec, and deliver to your collection
            centre or CPC the same day.
          </p>
          <Link
            href="/how-we-work"
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-medium text-night-ink underline decoration-night-ink-2 underline-offset-[5px] hover:decoration-night-ink"
          >
            The full daily line <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Reveal>
      </div>
      <Plate
        shot={SHOTS.nightDock}
        caption="A highway at night"
        position="50% 40%"
        className="[&_figcaption]:text-night-ink-2 [&_figcaption_span:first-child]:text-night-olive"
      />
    </section>
  );
}
