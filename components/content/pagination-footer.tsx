import { cn } from "@/lib/utils";
import Link from "next/link";

interface PaginationFooterProps {
  prev?: { url: string; slug: string; title: string };
  next?: { url: string; slug: string; title: string };
  className?: string;
}

/**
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
      {prev ? (
        <Link href={prev.url} className="group min-w-0">
          <span className="block text-muted-foreground">
            <span aria-hidden>&lt;- </span>Previous
          </span>
          <span className="block truncate underline decoration-muted-foreground/50 underline-offset-[3px] group-hover:decoration-foreground">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link href={next.url} className="group min-w-0 text-right">
          <span className="block text-muted-foreground">
            Next<span aria-hidden> -&gt;</span>
          </span>
          <span className="block truncate underline decoration-muted-foreground/50 underline-offset-[3px] group-hover:decoration-foreground">
            {next.title}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
