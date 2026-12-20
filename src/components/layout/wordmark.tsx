import Link from "next/link";
import { cn } from "@/lib/utils";

/** Text wordmark. Not a logo mark — swap for the official logo file when supplied. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        // Centred in the 44px tap target so the focus ring hugs the text instead of
        // leaving an empty band under it (seen on Android Chrome).
        "-mx-1.5 inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-[6px] px-1.5 leading-none",
        className,
      )}
    >
      <span className="font-display text-[1.5rem] font-medium tracking-[-0.02em] text-ink sm:text-[1.625rem]">
        Vervana
      </span>
      <span className="mono translate-y-[2px] text-olive">Services</span>
    </Link>
  );
}
