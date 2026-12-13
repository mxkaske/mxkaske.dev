import { type VariantProps, cva } from "class-variance-authority";

import { Link, type LinkProps } from "@/components/mdx/link";
import { cn } from "@/lib/utils";
import { Comment } from "./comment";

/**
 * A dated list: the index pages and the lists on home.
 *
 *   <EntryList>
 *     <Entry href="…">
 *       <EntryDate>2026-12-01</EntryDate>
 *       <EntryTitle>Title</EntryTitle>
 *       <EntryNote>Description</EntryNote>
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
 * inline   date, title and note on one line. On touch the row is padded to
 *          44px, since these lists stack with no gap.
 * stacked  the date is a fixed 10ch column, the width of an ISO date in mono,
 *          so every title and its note share one left edge. The 2ch between
 *          the columns is padding on the second one rather than a gap, so
 *          the cursor line runs through it unbroken. Below `sm` the date
 *          stacks above the title.
 */
const entryVariants = cva("entry", {
  variants: {
    layout: {
      inline: "entry-inline flex gap-[2ch] [@media(pointer:coarse)]:py-2.5",
      stacked:
        "grid sm:grid-cols-[10ch_minmax(0,1fr)] sm:[&>:not(time)]:pl-[2ch]",
    },
  },
  defaultVariants: {
    layout: "inline",
  },
});

export interface EntryProps
  extends Omit<LinkProps, "variant">, VariantProps<typeof entryVariants> {}

/**
 * The whole row is one link, from the date to the end of the column. Nothing
 * is underlined: the row under the pointer gets a cursor line, one line of
 * reverse video across the date and the title (`.entry` in
 * styles/globals.css). A note under the title is left as it is.
 */
export function Entry({ className, layout, ...props }: EntryProps) {
  return (
    <li>
      <Link
        variant="group"
        className={cn(entryVariants({ layout }), className)}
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
      className={cn("entry-cell text-muted-foreground", className)}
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
      className={cn("entry-cell min-w-0 text-foreground", className)}
      {...props}
    />
  );
}

/** In the stacked layout the note sits under the title, not under the date. */
export function EntryNote({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <Comment
      className={cn("entry-note sm:col-start-2", className)}
      {...props}
    />
  );
}
