import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/** The reading order of the inner pages, used by the "Next" link in the closing band. */
export const PAGE_ORDER = [
  { href: "/how-we-work", label: "How we work" },
  { href: "/quality", label: "Quality" },
  { href: "/supply", label: "What we supply" },
  { href: "/partners", label: "Who we work with" },
  { href: "/sourcing", label: "Sourcing" },
  { href: "/about", label: "About" },
] as const;

/**
 * Closing band on every page: the next page in the story on the left,
 * the one primary action on the right. Light band; the page's one dark
 * section is elsewhere.
 */
export function CtaBand({
  title,
  label = "Start a supply conversation",
  href = "/contact",
  location = "cta_band",
  from,
}: {
  title: string;
  label?: string;
  href?: string;
  location?: string;
  /** Current path; shows a link to the next page in PAGE_ORDER. */
  from?: string;
}) {
  const i = PAGE_ORDER.findIndex((p) => p.href === from);
  const next = i >= 0 && i < PAGE_ORDER.length - 1 ? PAGE_ORDER[i + 1] : undefined;
  return (
    <section className="border-t border-line bg-olive-soft/60" aria-label={title}>
      <div className="container-site flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-24">
        <p className="max-w-[22ch] font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em]">
          {title}
        </p>
        <Button asChild size="lg">
          <Link href={href} data-event="cta_click" data-location={location} data-label={label}>
            {label} <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
      {next && (
        <div className="border-t border-line">
          <div className="container-site">
            <Link
              href={next.href}
              className="group flex min-h-20 items-center justify-between gap-6 py-6"
              data-event="next_page"
              data-label={next.label}
            >
              <span className="mono text-ink-2">Next</span>
              <span className="flex items-center gap-3 font-display text-h3 text-ink group-hover:text-olive-deep">
                {next.label}
                <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-[240ms] group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
