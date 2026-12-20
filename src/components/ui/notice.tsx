import * as React from "react";
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

const TONES = {
  success: { box: "border-success/40 bg-success-soft text-success", Icon: CheckCircle2 },
  warning: { box: "border-warning/40 bg-warning-soft text-warning", Icon: TriangleAlert },
  error: { box: "border-error/40 bg-error-soft text-error", Icon: AlertCircle },
  info: { box: "border-info/40 bg-info-soft text-info", Icon: Info },
} as const;

/** Inline status message (form feedback, notices). Colour is never the only signal: icon + text. */
export const Notice = React.forwardRef<
  HTMLDivElement,
  { tone?: keyof typeof TONES; title?: string; children?: React.ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>
>(function Notice({ tone = "info", title, children, className, ...rest }, ref) {
  const { box, Icon } = TONES[tone];
  return (
    <div ref={ref} className={cn("flex gap-3 rounded-[4px] border p-4 text-small", box, className)} {...rest}>
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className={cn("text-ink", title && "mt-1")}>{children}</div>}
      </div>
    </div>
  );
});
