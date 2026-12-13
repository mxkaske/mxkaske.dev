import { cn } from "@/lib/utils";
import { Link, linkVariants } from "@/components/mdx/link";
import { PaginationKeys } from "./pagination-keys";

interface PaginationFooterProps {
  prev?: { url: string; slug: string; title: string };
  next?: { url: string; slug: string; title: string };
  className?: string;
}

const title = cn(linkVariants({ variant: "label" }), "block truncate");

/**
 * Every list on the site is newest first, so the entry before this one is
 * the newer one: `prev` is labelled "newer" and `next` "older".
 *
 * The left and right arrow keys follow the two links (PaginationKeys).
 *
 * Two columns that each truncate their title to one line, so a long title on
 * one side never pushes the other off a 320px screen.
 */
export function PaginationFooter({
  prev,
  next,
  className,
}: PaginationFooterProps) {
  return (
    <nav
      aria-label="Pagination"
      className={cn("mt-12 grid grid-cols-2 gap-[2ch]", className)}
    >
      <PaginationKeys prev={prev?.url} next={next?.url} />
      {prev ? (
        <Link
          href={prev.url}
          variant="group"
          className="min-w-0"
          aria-keyshortcuts="ArrowLeft"
        >
          <span className="block text-muted-foreground">
            <span aria-hidden className="select-none">
              &lt;-{" "}
            </span>
            Newer
          </span>
          <span className={title}>{prev.title}</span>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={next.url}
          variant="group"
          className="min-w-0 text-right"
          aria-keyshortcuts="ArrowRight"
        >
          <span className="block text-muted-foreground">
            Older
            <span aria-hidden className="select-none">
              {" "}
              -&gt;
            </span>
          </span>
          <span className={title}>{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}
