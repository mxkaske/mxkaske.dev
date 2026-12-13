import React from "react";
import { Brew } from "../../../../.content-collections/generated";
import { components } from "../../../../lib/mdx";
import { MDXContent } from "@content-collections/mdx/react";

export function Content({ post }: { post: Pick<Brew, "slug" | "mdx"> }) {
  React.useEffect(() => {
    fetch(`/api/views?slug=${post.slug}`, { method: "POST" });
  }, [post.slug]);

  return (
    <div className="prose post">
      <MDXContent components={components} code={post.mdx} />
    </div>
  );
}
