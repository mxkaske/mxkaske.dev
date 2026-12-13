import { useData } from "@hamur/adapter-react";
import { Content } from "../../../brew/post/[slug]/content";
import { formatDay } from "../../../../lib/formats";
import { PaginationFooter } from "../../../../components/content/pagination-footer";
import {
  PageHeader,
  PageHeaderMeta,
  PageHeaderTitle,
} from "../../../../components/content/page-header";
import { ViewsNumber } from "../../../../components/content/views-number";
import type { Route } from "./+types/[slug]";

export default function BrewPage() {
  const { item: post, prev, next } = useData<Route.Name>();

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
