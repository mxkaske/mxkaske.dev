import { notFound, type LoadHead } from "hamur/app";
import { head as metadataHead } from "../../../../lib/metadata";
import type { Route } from "./+types/[slug]";
import { getPhoto } from "#server";

export const load = (async ({ params }) => {
  const found = await getPhoto({ slug: params.slug });
  if (!found) notFound();
  return found;
}) satisfies Route.Load;

export const head = (({ data: { item: photo } }) => {
  const og = `/api/og/gallery?slug=${photo.slug}`;
  const description = `${photo.location} | ${photo.camera}`;

  return metadataHead({
    metadataBase: new URL("https://gallery.mxkaske.dev"),
    // The markdown twin (see server/api/markdown.ts), so agents need not guess the suffix.
    alternates: { types: { "text/markdown": `/photo/${photo.slug}.md` } },
    title: photo.title,
    description,
    twitter: {
      images: [og],
      card: "summary_large_image",
      title: photo.title,
      description,
    },
    openGraph: {
      type: "article",
      images: [og],
      title: photo.title,
      description,
      url: photo.url,
    },
  });
}) satisfies LoadHead<typeof load>;
