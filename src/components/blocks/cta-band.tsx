import Link from "next/link";
import { Button } from "@/components/ui/button";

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
    <section className="bg-forest text-cream" aria-label={title}>
      <div className="container-site flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-20">
        <p className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.02em]">
          {title}
        </p>
        <Button asChild size="lg">
          <Link href={href} data-event="cta_click" data-location={location} data-label={label}>
            {label}
          </Link>
        </Button>
      </div>
    </section>
  );
}
