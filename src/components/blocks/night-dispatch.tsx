import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SHOTS } from "@/content/images";
import { Plate } from "./editorial-image";
import { Reveal } from "./reveal";

/**
 * The page's one dark section: a full-bleed road plate and one paragraph.
 */
export function NightDispatch() {
  return (
    <section className="dark-section pb-16 pt-16 md:pb-28 md:pt-28" aria-labelledby="night-title">
      <div className="container-site mb-12 grid gap-8 md:mb-16 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow mb-4 text-night-olive">On schedule</p>
          <h2 id="night-title" className="max-w-[16ch] text-night-ink">
            Right time, right place.
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-5">
          <p className="text-night-ink-2">
            Demand comes in from the platforms, and we source against it at Azadpur and from
            growing-region partners. Stock is graded and held to platform norms, then delivered on the
            platform&rsquo;s schedule, as per its SOPs.
          </p>
          <Link
            href="/how-we-work"
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-medium text-night-ink underline decoration-night-ink-2 underline-offset-[5px] hover:decoration-night-ink"
          >
            How we work <ArrowRight aria-hidden="true" className="size-4" />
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
