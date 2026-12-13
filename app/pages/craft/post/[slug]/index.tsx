import { allCrafts } from "../../../../../.content-collections/generated";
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
import { notFound } from "hamur/app";

const sortedCrafts = allCrafts.sort((a, b) =>
  a.date.getTime() > b.date.getTime() ? -1 : 1,
);

export default async function CraftPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const postIndex = sortedCrafts.findIndex((c) => c.slug === slug);
  const post = sortedCrafts[postIndex];

  if (!post) notFound();

  const prev = sortedCrafts[postIndex - 1];
  const next = sortedCrafts[postIndex + 1];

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
