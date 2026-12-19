import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Closing call to action: a hairline band, not a dark block (only one dark section per page). */
export function CtaBand({
  title,
  label = "Start a supply conversation",
  href = "/contact",
  location = "cta_band",
}: {
  title: string;
  label?: string;
  href?: string;
  location?: string;
}) {
  return (
    <section className="border-t border-line bg-olive-soft/60" aria-label={title}>
      <div className="container-site flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-24">
        <p className="max-w-[22ch] font-display text-[clamp(1.875rem,3.5vw,2.875rem)] font-medium leading-[1.05] tracking-[-0.02em]">
          {title}
        </p>
        <Button asChild size="lg">
          <Link href={href} data-event="cta_click" data-location={location} data-label={label}>
            {label} <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
