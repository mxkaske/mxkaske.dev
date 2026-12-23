import { Photo } from "../../../../.content-collections/generated";
import { components } from "../../../../lib/mdx";
import { MDXContent } from "@content-collections/mdx/react";

export function Content({ photo }: { photo: Pick<Photo, "mdx"> }) {
  return (
    <div className="prose post">
      <MDXContent components={components} code={photo.mdx} />
    </div>
  );
}
