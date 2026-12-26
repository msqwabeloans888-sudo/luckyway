import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[background,box-shadow,border-color,color,filter] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-b from-gold-bright to-gold text-ink shadow-[0_0_28px_-6px_rgb(255_201_77/0.7)] hover:brightness-110",
        outline: "border border-gold/45 bg-ink/40 text-white hover:border-gold hover:text-gold-bright",
        ghost: "text-silver hover:text-white",
      },
      size: { default: "h-11 px-5", sm: "h-9 px-4", lg: "h-13 px-7 text-base" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({ className, variant, size, asChild = false, ...props }:
  React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
