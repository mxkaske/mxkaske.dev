import { Comment } from "../../components/content/comment";
import { PageHeaderTitle } from "../../components/content/page-header";
import { Link } from "../../components/mdx/link";
import { BasicLayout } from "../_components/basic-layout";

export default function NotFound() {
  return (
    <BasicLayout>
      <PageHeaderTitle>404 Not Found</PageHeaderTitle>
      <p>
        <Comment>This page doesn&apos;t exist.</Comment>
      </p>
      <p>
        <Link href="/">Return home</Link>
      </p>
    </BasicLayout>
  );
}
