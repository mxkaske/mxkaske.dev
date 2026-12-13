import { Link, type LinkProps } from "@/components/mdx/link";
import { cn } from "@/lib/utils";

/**
 * A dated list: the index pages and the lists on home.
 *
 *   <EntryList>
 *     <Entry href="…">
 *       <EntryDate>2026-12-01</EntryDate>
 *       <EntryTitle>Title</EntryTitle>
 *     </Entry>
 *   </EntryList>
 */
export function EntryList({
  className,
  ...props
}: React.HTMLAttributes<HTMLUListElement>) {
  return <ul className={className} {...props} />;
}

/**
 * One row, one link: the date, then the title. Nothing is underlined: the
 * row under the pointer is the cursor line, shown in reverse video from edge
 * to edge (`.entry` in styles/globals.css). A row is always one line: a
 * title too long for the column is cut with an ellipsis. On touch the row is
 * padded to 44px, since the rows stack with no gap.
 */
export function Entry({ className, ...props }: Omit<LinkProps, "variant">) {
  return (
    <li>
      <Link
        variant="group"
        className={cn(
          "entry flex gap-[2ch] [@media(pointer:coarse)]:py-2.5",
          className,
        )}
        {...props}
      />
    </li>
  );
}

export function EntryDate({
  className,
  ...props
}: React.TimeHTMLAttributes<HTMLTimeElement>) {
  return (
    <time
      className={cn("shrink-0 text-muted-foreground", className)}
      {...props}
    />
  );
}

export function EntryTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn("min-w-0 truncate text-foreground", className)}
      {...props}
    />
  );
}
