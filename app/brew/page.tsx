import { allBrews } from "@/.content-collections/generated";
import { Metadata } from "next";
import {
  Entry,
  EntryDate,
  EntryList,
  EntryNote,
  EntryTitle,
} from "@/components/content/entry";
import { PageHeaderTitle } from "@/components/content/page-header";
import { formatDay } from "@/lib/formats";

const TITLE = "brew.mxkaske.dev";
const DESCRIPTION = "Never. Stop. Brewing.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL("https://brew.mxkaske.dev"),
  // The markdown twin (see next.config.js), so agents need not guess the suffix.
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

const sortedBrews = [...allBrews].sort((a, b) =>
  a.date.getTime() > b.date.getTime() ? -1 : 1,
);

export default function Page() {
  return (
    <>
      <PageHeaderTitle className="mb-6">Never. Stop. Brewing.</PageHeaderTitle>
      <EntryList className="space-y-3">
        {sortedBrews.map((post) => (
          <Entry key={post.slug} href={post.url} layout="stacked">
            <EntryDate dateTime={post.date.toISOString()}>
              {formatDay(post.date)}
            </EntryDate>
            <EntryTitle>{post.title}</EntryTitle>
            <EntryNote>{post.description}</EntryNote>
          </Entry>
        ))}
      </EntryList>
      <p className="mt-6 text-muted-foreground">{sortedBrews.length} entries</p>
    </>
  );
}
