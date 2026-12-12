import { Link } from "@/components/mdx/link";
import { BasicLayout } from "./_components/basic-layout";

export default function NotFound() {
  return (
    <BasicLayout>
      <h1 className="font-bold">404 Not Found</h1>
      <p className="italic text-muted-foreground">
        The page you are looking for doesn&apos;t exist.
      </p>
      <p className="mt-6">
        <Link href="/">Return home</Link>
      </p>
    </BasicLayout>
  );
}
