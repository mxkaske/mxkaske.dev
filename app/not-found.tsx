import { PageHeaderTitle } from "@/components/content/page-header";
import { Link } from "@/components/mdx/link";
import { BasicLayout } from "./_components/basic-layout";
import { NoSuchPath } from "./_components/no-such-path";

export default function NotFound() {
  return (
    <BasicLayout>
      <PageHeaderTitle>404 Not Found</PageHeaderTitle>
      <NoSuchPath />
      {/* The way back is the next command at the prompt. */}
      <p>
        <span aria-hidden className="select-none text-muted-foreground">
          ${" "}
        </span>
        <Link href="/" aria-label="Return home">
          cd ~
        </Link>
      </p>
    </BasicLayout>
  );
}
