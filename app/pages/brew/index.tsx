import { read, useData, useHead } from "@hamur/adapter-react";
import {
  Entry,
  EntryDate,
  EntryList,
  EntryTitle,
} from "../../../components/content/entry";
import { PageHeaderTitle } from "../../../components/content/page-header";
import { formatDay } from "../../../lib/formats";
import { head, type Metadata } from "../../../lib/metadata";
import { getBrews } from "#server";

const TITLE = "brew.mxkaske.dev";
const DESCRIPTION = "Never. Stop. Brewing.";

const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL("https://brew.mxkaske.dev"),
  // The markdown twin (see server/api/markdown.ts), so agents need not guess the suffix.
  alternates: { types: { "text/markdown": "/index.md" } },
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

export const reads = { brews: read(getBrews) };

export default function Page() {
  const { brews: sortedBrews } = useData(reads);
  useHead(head(metadata));

  return (
    <>
      <PageHeaderTitle className="mb-6">Never. Stop. Brewing.</PageHeaderTitle>
      <EntryList>
        {sortedBrews.map((post) => (
          <Entry key={post.slug} href={post.url}>
            <EntryDate dateTime={post.date.toISOString()}>
              {formatDay(post.date)}
            </EntryDate>
            <EntryTitle>{post.title}</EntryTitle>
          </Entry>
        ))}
      </EntryList>
      <p className="mt-6 text-muted-foreground">{sortedBrews.length} entries</p>
    </>
  );
}
