import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DAILY_LINE } from "@/content/process";
import { MediaPlaceholder } from "./media-placeholder";
import { Reveal } from "./reveal";
import { SHOTS } from "@/content/images";

const NIGHT_STEPS = [DAILY_LINE[0], DAILY_LINE[1], DAILY_LINE[2], DAILY_LINE[4]];

/** The page's one dark section: the overnight run from indent to dispatch. */
export function NightDispatch() {
  const photo = SHOTS.nightDock;
  return (
    <section className="dark-section section" aria-labelledby="night-title">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow mb-4 text-night-olive">The night before</p>
            <h2 id="night-title" className="max-w-[16ch] text-night-ink">
              Every morning starts the night before.
            </h2>
          </Reveal>
          <ol className="mt-12 border-b border-night-line">
            {NIGHT_STEPS.map((s) => (
              <li key={s.title} className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-night-line py-5">
                <span className="mono tabular pt-1 text-night-olive">{s.time}</span>
                <div>
                  <h3 className="text-[1.25rem] text-night-ink">{s.title}</h3>
                  <p className="mt-1 text-[0.9375rem] text-night-ink-2">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/how-we-work"
            className="mt-10 inline-flex min-h-11 items-center gap-1.5 font-medium text-night-ink underline decoration-night-ink-2 underline-offset-[5px] hover:decoration-night-ink"
          >
            The full daily line <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="lg:col-span-7 lg:pt-2">
          <MediaPlaceholder
            label="Night dispatch"
            src={photo.src}
            alt={photo.alt}
            blurDataURL={photo.blurDataURL}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="rounded-[8px] bg-night-2"
          />
        </div>
      </div>
    </section>
  );
}
