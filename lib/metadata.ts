import type { HeadInput } from "hamur/app";

/**
 * The part of Next's `Metadata` the pages use, so each page keeps the object
 * it always had. `head()` writes the tags Next wrote for it, in Next's order,
 * with every URL made absolute against `metadataBase`.
 */
export type Metadata = {
  title?: string;
  description?: string;
  metadataBase: URL;
  alternates?: { types: Record<string, string> };
  twitter: {
    images: string[];
    card: string;
    title?: string;
    description?: string;
  };
  openGraph: {
    type: string;
    images: string[];
    title?: string;
    description?: string;
    url?: string;
  };
};

type Tag = { name?: string; property?: string; content?: string };

export function head({
  title,
  description,
  metadataBase,
  alternates,
  twitter,
  openGraph,
}: Metadata): Pick<HeadInput, "title" | "meta" | "link"> {
  const url = (path: string) => new URL(path, metadataBase).href;
  const tags: Tag[] = [
    { name: "description", content: description },
    { property: "og:title", content: openGraph.title },
    { property: "og:description", content: openGraph.description },
    { property: "og:url", content: openGraph.url && url(openGraph.url) },
    ...openGraph.images.map((image) => ({
      property: "og:image",
      content: url(image),
    })),
    { property: "og:type", content: openGraph.type },
    { name: "twitter:card", content: twitter.card },
    { name: "twitter:title", content: twitter.title },
    { name: "twitter:description", content: twitter.description },
    ...twitter.images.map((image) => ({
      name: "twitter:image",
      content: url(image),
    })),
  ];

  return {
    title,
    meta: tags.filter((tag): tag is Tag & { content: string } =>
      Boolean(tag.content),
    ),
    link: Object.entries(alternates?.types ?? {}).map(([type, href]) => ({
      rel: "alternate",
      type,
      href: url(href),
    })),
  };
}
