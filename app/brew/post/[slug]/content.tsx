import { Brew } from "../../../../.content-collections/generated";
import { components } from "../../../../lib/mdx";
import { MDXContent } from "@content-collections/mdx/react";

export function Content({ post }: { post: Pick<Brew, "mdx"> }) {
  return (
    <div className="prose post">
      <MDXContent components={components} code={post.mdx} />
    </div>
  );
}
