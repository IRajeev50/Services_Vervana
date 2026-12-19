import * as React from "react";
import { cn } from "@/lib/utils";

export const fieldBase =
  "w-full rounded-[12px] border border-line bg-white px-4 py-2.5 text-base text-ink placeholder:text-muted/80 transition-colors focus-visible:border-leaf aria-[invalid=true]:border-chilli disabled:opacity-60";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(fieldBase, "min-h-11", className)} {...props} />;
}

export { Input };
