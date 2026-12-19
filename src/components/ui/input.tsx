import * as React from "react";
import { cn } from "@/lib/utils";

export const fieldBase =
  "w-full rounded-[4px] border border-line-strong bg-surface px-4 py-2.5 text-base text-ink placeholder:text-ink-2/80 transition-colors duration-[120ms] focus-visible:border-ink aria-[invalid=true]:border-rust-deep disabled:opacity-60";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(fieldBase, "min-h-11", className)} {...props} />;
}

export { Input };
