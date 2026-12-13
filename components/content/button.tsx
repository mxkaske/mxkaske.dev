import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "../../lib/utils";

/**
 * The site's button: a bracketed word (`.bracketed` in app/styles/globals.css).
 * The current choice (`aria-current="page"`, `aria-pressed`) is set bold.
 * Not to be confused with `ui/button`, which the craft demos are built on.
 *
 * default  the padding is part of the layout.
 * flush    same tap target, but it does not grow the line it sits on.
 * text     no padding; a button inside a sentence.
 */
const buttonVariants = cva(
  "bracketed lowercase text-foreground disabled:text-muted-foreground aria-pressed:font-bold aria-[current=page]:font-bold",
  {
    variants: {
      size: {
        default: "py-2.5",
        flush: "-my-2.5 py-2.5",
        text: "",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ size }), className)}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
