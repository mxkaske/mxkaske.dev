import { Photo } from "../../../../.content-collections/generated";
import { components } from "../../../../lib/mdx";
import { MDXContent } from "@content-collections/mdx/react";
import React from "react";

export function Content({ photo }: { photo: Pick<Photo, "slug" | "mdx"> }) {
  React.useEffect(() => {
    fetch(`/api/views?slug=${photo.slug}`, { method: "POST" });
  }, [photo.slug]);

  return (
    <div className="prose post">
      <MDXContent components={components} code={photo.mdx} />
    </div>
  );
}
