import { cn } from "@/lib/utils";
import { Footer } from "./footer";
import { Header } from "./header";

/**
 * The page column. Everything outside prose is 14px mono on a 24px line (see
 * the type system in styles/globals.css); children only change color, weight
 * or style, never size.
 */
// The only rule on the site: a dashed hairline above and below the page.
const rule = "border-t border-dashed border-muted-foreground/40";

export function BasicLayout({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex min-h-screen max-w-2xl flex-col gap-6 px-4 py-8 font-mono text-sm lowercase tabular-nums leading-6 antialiased sm:px-6 sm:py-12",
        className,
      )}
    >
      <Header />
      <hr className={rule} />
      <main className="flex flex-1 flex-col">{children}</main>
      <hr className={rule} />
      <Footer />
    </div>
  );
}
