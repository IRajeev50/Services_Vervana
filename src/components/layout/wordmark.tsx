import Link from "next/link";
import { cn } from "@/lib/utils";

/** Text wordmark. Not a logo mark — swap for the official logo file when supplied. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex min-h-11 items-baseline gap-2 leading-none", className)}>
      <span className="font-display text-[1.625rem] font-medium tracking-[-0.02em] text-ink">Vervana</span>
      <span className="mono text-olive">Services</span>
    </Link>
  );
}
