import { cn } from "@/lib/utils";

/**
 * A description, written as a `//` comment. The slashes are decoration and
 * hidden from screen readers.
 */
export function Comment({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cn("text-muted-foreground", className)} {...props}>
      <span aria-hidden>{"// "}</span>
      {children}
    </span>
  );
}
