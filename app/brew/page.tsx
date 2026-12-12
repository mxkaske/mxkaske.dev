import { allBrews } from "@/.content-collections/generated";
import { Metadata } from "next";
import Link from "next/link";
import { formatDay } from "@/lib/formats";

const TITLE = "brew.mxkaske.dev";
const DESCRIPTION = "Never. Stop. Brewing.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL("https://brew.mxkaske.dev"),
  twitter: {
    images: [`/api/og?title=${TITLE}&description=${DESCRIPTION}`],
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  openGraph: {
    type: "website",
    images: [`/api/og?title=${TITLE}&description=${DESCRIPTION}`],
    title: TITLE,
    description: DESCRIPTION,
  },
};

const sortedBrews = [...allBrews].sort((a, b) =>
  a.date.getTime() > b.date.getTime() ? -1 : 1,
);

export default function Page() {
  return (
    <>
      <h1 className="page-title mb-6 font-bold">Never. Stop. Brewing.</h1>
      <ul className="space-y-3">
        {sortedBrews.map((post) => (
          <li key={post.slug}>
            {/* The whole row is one link: date, title and comment. The date
              column is a fixed 10ch, the width of an ISO date in mono, so
              every title and its comment share one left edge. Below `sm`
              the date stacks above the title. */}
            <Link
              href={post.url}
              className="group grid sm:grid-cols-[10ch_minmax(0,1fr)] sm:gap-x-[2ch]"
            >
              <time
                dateTime={post.date.toISOString()}
                className="text-muted-foreground"
              >
                {formatDay(post.date)}
              </time>
              <span className="min-w-0">
                <span className="underline decoration-muted-foreground/50 underline-offset-[3px] group-hover:decoration-foreground">
                  {post.title}
                </span>
              </span>
              {/* Description: a comment under the title. */}
              <span className="text-muted-foreground sm:col-start-2">
                <span aria-hidden>{"// "}</span>
                {post.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-muted-foreground">{sortedBrews.length} entries</p>
    </>
  );
}
