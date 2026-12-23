import { read, useData, useHead } from "@hamur/adapter-react";
import {
  Entry,
  EntryDate,
  EntryList,
  EntryTitle,
} from "../../../components/content/entry";
import { PageHeaderTitle } from "../../../components/content/page-header";
import { formatDay } from "../../../lib/formats";
import { BasicLayout } from "../../_components/basic-layout";
import { head, type Metadata } from "../../../lib/metadata";
import { getCrafts } from "#server";

const TITLE = "craft.mxkaske.dev";
const DESCRIPTION = "Never. Stop. Crafting.";

const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL("https://craft.mxkaske.dev"),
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

export const reads = { crafts: read(getCrafts) };

export default function Page() {
  const { crafts: sortedCrafts } = useData(reads);
  useHead(head(metadata));

  return (
    <BasicLayout>
      <PageHeaderTitle className="mb-6">Never. Stop. Crafting.</PageHeaderTitle>
      <EntryList>
        {sortedCrafts.map((post) => (
          <Entry key={post.slug} href={post.url}>
            <EntryDate dateTime={post.date.toISOString()}>
              {formatDay(post.date)}
            </EntryDate>
            <EntryTitle>{post.title}</EntryTitle>
          </Entry>
        ))}
      </EntryList>
      <p className="mt-6 text-muted-foreground">
        {sortedCrafts.length} entries
      </p>
    </BasicLayout>
  );
}
