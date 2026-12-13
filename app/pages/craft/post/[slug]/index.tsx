import { useData } from "@hamur/adapter-react";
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
import type { Route } from "./+types/index";

export default function CraftPage() {
  const { item: post, prev, next } = useData<Route.Name>();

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
