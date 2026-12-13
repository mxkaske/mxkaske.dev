import { cn } from "../../lib/utils";

/**
 * The only rule on the site: a dashed hairline. Under the header, above the
 * footer, and between the sections of a page.
 */
export function Rule({
  className,
  ...props
}: React.HTMLAttributes<HTMLHRElement>) {
  return (
    <hr
      className={cn(
        "border-t border-dashed border-muted-foreground/40",
        className,
      )}
      {...props}
    />
  );
}
