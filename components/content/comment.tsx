import { cn } from "../../lib/utils";

/**
 * A description, written as a `//` comment. The slashes are decoration:
 * hidden from screen readers and left out of a text selection.
 */
export function Comment({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cn("text-muted-foreground", className)} {...props}>
      <span aria-hidden className="select-none">
        {"// "}
      </span>
      {children}
    </span>
  );
}
