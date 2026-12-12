import { Comment } from "@/components/content/comment";
import { PageHeaderTitle } from "@/components/content/page-header";
import { Link } from "@/components/mdx/link";
import { BasicLayout } from "./_components/basic-layout";

export default function NotFound() {
  return (
    <BasicLayout>
      <PageHeaderTitle>404 Not Found</PageHeaderTitle>
      <p>
        <Comment>The page you are looking for doesn&apos;t exist.</Comment>
      </p>
      <p className="mt-6">
        <Link href="/">Return home</Link>
      </p>
    </BasicLayout>
  );
}
