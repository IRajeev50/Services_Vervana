import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] px-5 py-2.5 text-[0.9375rem] font-medium transition-colors duration-[120ms] ease-[var(--ease)] disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-ink text-bg hover:bg-[color-mix(in_srgb,var(--ink),black_8%)]",
        secondary:
          "border border-ink text-ink hover:bg-[color-mix(in_srgb,var(--bg),black_6%)]",
        onDark:
          "bg-night-ink text-night hover:bg-[color-mix(in_srgb,var(--night-ink),black_8%)]",
        onDarkOutline:
          "border border-night-ink-2 text-night-ink hover:bg-night-2",
        ghost: "text-ink hover:bg-surface-2",
      },
      size: {
        default: "",
        sm: "min-h-10 px-4 text-sm",
        lg: "min-h-12 px-6 text-base",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
