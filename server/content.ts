import {
  allBrews,
  allCrafts,
  allPhotos,
} from "../.content-collections/generated";
import { createError, defineHandler } from "hamur/server";
import { z } from "zod";

/**
 * What the pages read from the collections. A page gets only the fields it
 * draws: the compiled MDX of one post, never of all of them.
 */

const bySlug = z.object({ slug: z.string() });

const newestFirst = <T extends { date: Date }>(items: T[]) =>
  [...items].sort((a, b) => (a.date.getTime() > b.date.getTime() ? -1 : 1));

const crafts = newestFirst(allCrafts);
const brews = newestFirst(allBrews);
const photos = newestFirst(allPhotos);

type Entry = { slug: string; url: string; title: string; date: Date };

const entry = ({ slug, url, title, date }: Entry) => ({
  slug,
  url,
  title,
  date,
});

const tile = ({
  slug,
  url,
  title,
  date,
  image,
  alt,
  width,
  height,
  orientation,
  blurDataURL,
}: (typeof photos)[number]) => ({
  slug,
  url,
  title,
  date,
  image,
  alt,
  width,
  height,
  orientation,
  blurDataURL,
});

/** The item at `slug` with its neighbours; a 404 if there is none. */
function find<T extends Entry, R>(
  items: T[],
  slug: string,
  pick: (item: T) => R,
) {
  const index = items.findIndex((item) => item.slug === slug);
  if (index === -1) throw createError({ status: 404 });
  const prev = items[index - 1];
  const next = items[index + 1];
  return {
    item: pick(items[index]),
    prev: prev && entry(prev),
    next: next && entry(next),
  };
}

export const getCrafts = defineHandler({
  method: "GET",
  handler: () => crafts.map(entry),
});

export const getCraft = defineHandler({
  method: "GET",
  input: bySlug,
  handler: ({ slug }) =>
    find(crafts, slug, ({ content, _meta, ...post }) => post),
});

export const getBrews = defineHandler({
  method: "GET",
  handler: () => brews.map(entry),
});

export const getBrew = defineHandler({
  method: "GET",
  input: bySlug,
  handler: ({ slug }) =>
    find(brews, slug, ({ content, _meta, ...post }) => post),
});

export const getPhotos = defineHandler({
  method: "GET",
  handler: () => photos.map(tile),
});

export const getPhoto = defineHandler({
  method: "GET",
  input: bySlug,
  handler: ({ slug }) =>
    find(photos, slug, ({ content, _meta, ...photo }) => photo),
});
