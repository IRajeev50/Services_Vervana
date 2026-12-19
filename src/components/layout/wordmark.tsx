import Link from "next/link";
import { cn } from "@/lib/utils";

/** Text wordmark. Not a logo mark — swap for the official logo file when supplied. */
export function Wordmark({ className, tone = "ink" }: { className?: string; tone?: "ink" | "cream" }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex min-h-11 flex-col justify-center leading-none", className)}
    >
      <span
        className={cn(
          "font-display text-[1.625rem] font-semibold tracking-[-0.02em]",
          tone === "ink" ? "text-forest" : "text-cream",
        )}
      >
        Vervana
      </span>
      <span
        className={cn(
          "mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.24em]",
          tone === "ink" ? "text-muted" : "text-cream/80",
        )}
      >
        Services
      </span>
    </Link>
  );
}
