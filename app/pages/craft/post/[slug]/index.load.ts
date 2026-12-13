import { notFound, type LoadHead } from "hamur/app";
import { head as metadataHead } from "../../../../../lib/metadata";
import type { Route } from "./+types/index";
import { getCraft } from "#server";

export const load = (async ({ params }) => {
  const found = await getCraft({ slug: params.slug });
  if (!found) notFound();
  return found;
}) satisfies Route.Load;

export const head = (({ data: { item: post } }) =>
  metadataHead({
    metadataBase: new URL("https://craft.mxkaske.dev"),
    // The markdown twin (see server/api/markdown.ts), so agents need not guess the suffix.
    alternates: { types: { "text/markdown": `/post/${post.slug}.md` } },
    title: post.title,
    description: post.description,
    twitter: {
      images: [`/api/og?title=${post.title}&description=${post.description}`],
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
    openGraph: {
      type: "website",
      images: [`/api/og?title=${post.title}&description=${post.description}`],
      title: post.title,
      description: post.description,
      url: `/posts/${post.slug}`,
    },
  })) satisfies LoadHead<typeof load>;
