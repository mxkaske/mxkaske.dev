import { param, read, useData, useHead } from "@hamur/adapter-react";
import { Content } from "../../../brew/post/[slug]/content";
import { formatDay } from "../../../../lib/formats";
import { PaginationFooter } from "../../../../components/content/pagination-footer";
import {
  PageHeader,
  PageHeaderMeta,
  PageHeaderTitle,
} from "../../../../components/content/page-header";
import { ViewsNumber } from "../../../../components/content/views-number";
import { head as metadataHead } from "../../../../lib/metadata";
import { getBrew } from "#server";

type Item = Awaited<ReturnType<typeof getBrew>>["item"];

const head = (post: Item) =>
  metadataHead({
    metadataBase: new URL("https://brew.mxkaske.dev"),
    // The markdown twin (see server/api/markdown.ts), so agents need not guess the suffix.
    alternates: { types: { "text/markdown": `/post/${post.slug}.md` } },
    title: post.title,
    description: post.description,
    twitter: {
      images: [`/api/og?title=${post.title}&description=${post.description}`],
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
    openGraph: {
      type: "website",
      images: [`/api/og?title=${post.title}&description=${post.description}`],
      title: post.title,
      description: post.description,
      url: `/posts/${post.slug}`,
    },
  });

export const reads = { brew: read(getBrew, { slug: param("slug") }) };

export default function BrewPage() {
  const { item: post, prev, next } = useData(reads).brew;
  useHead(head(post));

  return (
    <article>
      <PageHeader>
        <PageHeaderTitle>{post.title}</PageHeaderTitle>
        <PageHeaderMeta>
          <span>{formatDay(new Date(post.date))}</span>
          <span>{post.readingTime}</span>
          <ViewsNumber />
        </PageHeaderMeta>
      </PageHeader>
      <Content post={post} />
      <PaginationFooter prev={prev} next={next} />
    </article>
  );
}
