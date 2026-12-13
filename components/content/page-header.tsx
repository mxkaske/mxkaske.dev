import { cn } from "../../lib/utils";
import React from "react";
import { InlineList } from "./inline-list";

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

/** Pass the values, get the `|` separators. */
export function PageHeaderMeta({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <InlineList
      className={cn("flex flex-wrap text-muted-foreground", className)}
      {...props}
    />
  );
}
