import { type VariantProps, cva } from "class-variance-authority";

import { Link, type LinkProps, linkVariants } from "@/components/mdx/link";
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
 *          so every title and its note share one left edge. Below `sm` the
 *          date stacks above the title.
 */
const entryVariants = cva("", {
  variants: {
    layout: {
      inline: "flex gap-[2ch] [@media(pointer:coarse)]:py-2.5",
      stacked: "grid sm:grid-cols-[10ch_minmax(0,1fr)] sm:gap-x-[2ch]",
    },
  },
  defaultVariants: {
    layout: "inline",
  },
});

export interface EntryProps
  extends Omit<LinkProps, "variant">, VariantProps<typeof entryVariants> {}

/**
 * The whole row is one link, from the date to the end of the column; only
 * the title is underlined, so it still reads as the thing you are opening.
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
  return <time className={cn("text-muted-foreground", className)} {...props} />;
}

export function EntryTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(linkVariants({ variant: "label" }), "min-w-0", className)}
      {...props}
    />
  );
}

/** In the stacked layout the note sits under the title, not under the date. */
export function EntryNote({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return <Comment className={cn("sm:col-start-2", className)} {...props} />;
}
