import type { MetadataRoute } from "next";

// v3 is an archive of a previous design: keep it out of search results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
    sitemap: "https://v3.mxkaske.dev/sitemap.xml",
  };
}
