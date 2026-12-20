import * as React from "react";
import { cn } from "@/lib/utils";
import { fieldBase } from "./input";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea className={cn(fieldBase, "min-h-32 resize-y", className)} {...props} />;
}

export { Textarea };
