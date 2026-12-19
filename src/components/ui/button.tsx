import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[12px] px-5 py-2.5 text-[0.9375rem] font-semibold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // One saffron element per viewport.
        primary:
          "bg-saffron-deep text-white hover:bg-[color-mix(in_srgb,var(--saffron-deep),black_8%)]",
        secondary:
          "border border-ink/20 bg-transparent text-ink hover:bg-[color-mix(in_srgb,var(--cream),black_8%)]",
        onDark:
          "border border-cream/40 bg-transparent text-cream hover:bg-[color-mix(in_srgb,var(--forest),black_8%)]",
        light:
          "bg-cream text-forest hover:bg-[color-mix(in_srgb,var(--cream),black_8%)]",
        ghost: "text-ink hover:bg-sand",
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
