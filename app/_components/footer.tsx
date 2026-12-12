import { InlineList } from "@/components/content/inline-list";
import { Link } from "@/components/mdx/link";
import { ModeToggle } from "@/components/theme/toggle-mode";
import { cn } from "@/lib/utils";

// 44px tall, and widened into the space around the `|` separators (the
// negative margin cancels the padding, so nothing moves): "X" alone is 1ch.
const tap = "-mx-[1.5ch] px-[1.5ch] py-2.5";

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
      <InlineList>
        <Link href="https://x.com/mxkaske" className={tap}>
          X
        </Link>
        <Link href="https://github.com/mxkaske/mxkaske.dev" className={tap}>
          GitHub
        </Link>
        <Link href="https://openstatus.dev" className={tap}>
          OpenStatus
        </Link>
      </InlineList>
      <ModeToggle />
    </footer>
  );
}
