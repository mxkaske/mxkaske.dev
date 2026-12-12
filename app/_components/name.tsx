import Link from "next/link";

/** The site name: plain mono text, set bold. No underline — it is the one
 * link everyone already expects to lead home. */
export function Name() {
  return (
    <Link href="/" className="font-bold hover:underline">
      mxkaske
    </Link>
  );
}
