import { allCrafts } from "@/.content-collections/generated";
import { formatDay } from "@/lib/formats";
import { Metadata } from "next";
import Link from "next/link";
import { BasicLayout } from "../_components/basic-layout";

const TITLE = "craft.mxkaske.dev";
const DESCRIPTION = "Never. Stop. Crafting.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL("https://craft.mxkaske.dev"),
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

const sortedCrafts = [...allCrafts].sort((a, b) =>
  a.date.getTime() > b.date.getTime() ? -1 : 1,
);

export default function Page() {
  return (
    <BasicLayout>
      <h1 className="mb-6 font-bold">Never. Stop. Crafting.</h1>
      <ul className="space-y-4 sm:space-y-2">
        {sortedCrafts.map((post) => (
          <li key={post.slug}>
            {/* One link per row. The date column is a fixed 12ch — the width
              of "Dec 01, 2026" in mono — so every title starts on the same
              column, and a title too long for the row is cut with an ellipsis
              (the full title opens the post). Below `sm` a 12ch column would
              leave a title ~20 characters, so the date stacks above it and
              the title wraps instead. */}
            <Link
              href={post.url}
              className="group grid sm:grid-cols-[12ch_minmax(0,1fr)] sm:gap-x-[2ch] sm:py-1"
            >
              <time
                dateTime={post.date.toISOString()}
                className="text-muted-foreground"
              >
                {formatDay(post.date)}
              </time>
              <span className="sm:truncate">
                <span className="underline decoration-muted-foreground/50 underline-offset-[3px] group-hover:decoration-foreground">
                  {post.title}
                </span>
              </span>
              {/* Description: second line, under the title column, wraps. */}
              <span className="italic text-muted-foreground sm:col-start-2">
                {post.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </BasicLayout>
  );
}
