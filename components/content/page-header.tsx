import { cn } from "@/lib/utils";
import React from "react";

/**
 * The block every post opens with: a bold title and a muted meta line.
 */
export function PageHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return <header className={cn("mb-12", className)} {...props} />;
}

export function PageHeaderTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h1 className={cn("page-title font-bold", className)} {...props} />;
}

/**
 * The `|` between items belongs to the meta line, not to the caller — written
 * out by hand at each call site it drifts. Pass the values, get the separators.
 */
export function PageHeaderMeta({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-wrap text-muted-foreground", className)}
      {...props}
    >
      {React.Children.toArray(children).map((child, index) => (
        <React.Fragment key={index}>
          {index > 0 ? (
            <span className="mx-[1ch]" aria-hidden>
              |
            </span>
          ) : null}
          {child}
        </React.Fragment>
      ))}
    </div>
  );
}
