import { Footer } from "@/app/_components/footer";

/**
 * The table is the showcased work and keeps its sans; only the note above it
 * and the footer speak in the site's mono.
 */
export default function BaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="container mx-auto flex min-h-screen flex-col gap-8 px-4 py-8">
      <p className="font-mono text-sm lowercase leading-6 text-muted-foreground">
        <span aria-hidden>{"// "}</span>
        Work in progress
      </p>
      <div className="flex flex-1 flex-col">{children}</div>
      <Footer className="font-mono text-sm leading-6" />
    </main>
  );
}
