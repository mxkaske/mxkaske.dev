import { cn } from "../../lib/utils";
import React from "react";

/**
 * Items on one line with a `|` between them. The separator belongs to the
 * list, not to the caller: written out by hand at each call site it drifts.
 */
export function InlineList({
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...props}>
      {React.Children.toArray(children).map((child, index) => (
        <React.Fragment key={index}>
          {index > 0 ? <InlineListSeparator /> : null}
          {child}
        </React.Fragment>
      ))}
    </div>
  );
}

export function InlineListSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      aria-hidden
      className={cn("mx-[1ch] text-muted-foreground", className)}
      {...props}
    >
      |
    </span>
  );
}
