import { Link } from "@/components/mdx/link";
import { ModeToggle } from "@/components/theme/toggle-mode";
import { cn } from "@/lib/utils";

export function Footer({
  className,
  ...props
}: React.PropsWithChildren<React.HTMLAttributes<HTMLElement>>) {
  return (
    <footer
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2",
        className,
      )}
      {...props}
    >
      <div>
        <Link href="https://x.com/mxkaske" className="py-2">
          X
        </Link>
        <span className="mx-2 text-muted-foreground" aria-hidden>
          |
        </span>
        <Link href="https://github.com/mxkaske/mxkaske.dev" className="py-2">
          GitHub
        </Link>
        <span className="mx-2 text-muted-foreground" aria-hidden>
          |
        </span>
        <Link href="https://openstatus.dev" className="py-2">
          OpenStatus
        </Link>
      </div>
      <ModeToggle />
    </footer>
  );
}
