import {
  allBrews,
  allCrafts,
  allPhotos,
} from "../.content-collections/generated";
import { defineHandler } from "hamur/server";

const crafts = allCrafts.map((craft) => ({
  url: `https://craft.mxkaske.dev/post/${craft.slug}`,
  lastModified: craft.date,
}));

const brews = allBrews.map((brew) => ({
  url: `https://brew.mxkaske.dev/post/${brew.slug}`,
  lastModified: brew.date,
}));

const photos = allPhotos.map((photo) => ({
  url: `https://gallery.mxkaske.dev/photo/${photo.slug}`,
  lastModified: photo.date,
}));

const rest = [
  {
    url: "https://mxkaske.dev",
    lastModified: new Date(),
  },
  {
    url: "https://gallery.mxkaske.dev",
    lastModified: new Date(),
  },
];

function sitemap() {
  return [...crafts, ...brews, ...photos, ...rest];
}

/** The XML Next wrote for `app/sitemap.ts`. */
export const sitemapXml = defineHandler({
  route: "/sitemap.xml",
  method: "GET",
  raw: true,
  handler: () => {
    const urls = sitemap().map(
      ({ url, lastModified }) =>
        `<url>\n<loc>${url}</loc>\n<lastmod>${lastModified.toISOString()}</lastmod>\n</url>\n`,
    );
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("")}</urlset>\n`,
      { headers: { "Content-Type": "application/xml" } },
    );
  },
});
