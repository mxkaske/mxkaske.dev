import { allCrafts } from "@/.content-collections/generated";
import {
  Entry,
  EntryDate,
  EntryList,
  EntryNote,
  EntryTitle,
} from "@/components/content/entry";
import { PageHeaderTitle } from "@/components/content/page-header";
import { formatDay } from "@/lib/formats";
import { Metadata } from "next";
import { BasicLayout } from "../_components/basic-layout";

const TITLE = "craft.mxkaske.dev";
const DESCRIPTION = "Never. Stop. Crafting.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL("https://craft.mxkaske.dev"),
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

const sortedCrafts = [...allCrafts].sort((a, b) =>
  a.date.getTime() > b.date.getTime() ? -1 : 1,
);

export default function Page() {
  return (
    <BasicLayout>
      <PageHeaderTitle className="mb-6">Never. Stop. Crafting.</PageHeaderTitle>
      <EntryList className="space-y-3">
        {sortedCrafts.map((post) => (
          <Entry key={post.slug} href={post.url} layout="stacked">
            <EntryDate dateTime={post.date.toISOString()}>
              {formatDay(post.date)}
            </EntryDate>
            <EntryTitle>{post.title}</EntryTitle>
            <EntryNote>{post.description}</EntryNote>
          </Entry>
        ))}
      </EntryList>
      <p className="mt-6 text-muted-foreground">
        {sortedCrafts.length} entries
      </p>
    </BasicLayout>
  );
}
