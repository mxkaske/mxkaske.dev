import { useAsyncData, useHead, useRoute } from "@hamur/adapter-react";
import { Content } from "../../../../craft/post/[slug]/content";
import { formatDay } from "../../../../../lib/formats";
import { PaginationFooter } from "../../../../../components/content/pagination-footer";
import {
  PageHeader,
  PageHeaderMeta,
  PageHeaderTitle,
} from "../../../../../components/content/page-header";
import { ViewsNumber } from "../../../../../components/content/views-number";
import { Link } from "../../../../../components/mdx/link";
import { head as metadataHead } from "../../../../../lib/metadata";
import { getCraft } from "#server";

type Item = Awaited<ReturnType<typeof getCraft>>["item"];

const head = (post: Item) =>
  metadataHead({
    metadataBase: new URL("https://craft.mxkaske.dev"),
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

export default function CraftPage() {
  const { slug } = useRoute().params;
  const { data, error } = useAsyncData(getCraft, () => ({
    slug: String(slug),
  }));
  if (error) throw error;
  useHead(data ? head(data.item) : {});
  if (!data) return null;
  const { item: post, prev, next } = data;

  return (
    <article>
      <PageHeader>
        <PageHeaderTitle>{post.title}</PageHeaderTitle>
        <PageHeaderMeta>
          <span>{formatDay(new Date(post.date))}</span>
          <span>{post.readingTime}</span>
          <Link href={post.githubUrl}>Source code</Link>
          {/* Last: its width changes when the count arrives. */}
          <ViewsNumber />
        </PageHeaderMeta>
      </PageHeader>
      <Content post={post} />
      <PaginationFooter prev={prev} next={next} />
    </article>
  );
}
