import { Link } from "@/components/mdx/link";
import { BasicLayout } from "./_components/basic-layout";

export default function NotFound() {
  return (
    <BasicLayout>
      <h1 className="page-title font-bold">404 Not Found</h1>
      <p className="text-muted-foreground">
        <span aria-hidden>{"// "}</span>
        The page you are looking for doesn&apos;t exist.
      </p>
      <p className="mt-6">
        <Link href="/">Return home</Link>
      </p>
    </BasicLayout>
  );
}
