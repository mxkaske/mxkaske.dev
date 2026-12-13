const { withContentCollections } = require("@content-collections/next");

// Everything a section's subdomain serves from its own folder. What is left
// out is shared by every host: the API, static files and llms.txt.
const SECTION_SOURCE =
  "/:path((?!api|assets|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|llms.txt).*)";

// `text/markdown` anywhere in Accept, unless its q-value is 0 (an explicit
// refusal; `q=0.5` and friends still count). Next anchors `has` values as
// `^...$`, so the `(.*)` on both sides stay.
const ACCEPTS_MARKDOWN =
  "(.*)text/markdown(?!\\s*;\\s*q=0(?:\\.0*)?\\s*(?:,|$))(.*)";

// Files, not pages: the markdown route has no representation for them.
const NOT_A_PAGE =
  "(?!.*\\.(?:txt|xml|json|ico|png|jpe?g|svg|webp|gif|js|css|map|woff2?|webmanifest|pdf)$)";

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: SECTION_SOURCE,
          has: [
            {
              type: "host",
              value:
                process.env.VERCEL_ENV === "production"
                  ? "craft.mxkaske.dev"
                  : "craft.localhost",
            },
          ],
          destination: "/craft/:path*",
        },
        {
          source: SECTION_SOURCE,
          has: [
            {
              type: "host",
              value:
                process.env.VERCEL_ENV === "production"
                  ? "brew.mxkaske.dev"
                  : "brew.localhost",
            },
          ],
          destination: "/brew/:path*",
        },
        {
          source: SECTION_SOURCE,
          has: [
            {
              type: "host",
              value:
                process.env.VERCEL_ENV === "production"
                  ? "gallery.mxkaske.dev"
                  : "gallery.localhost",
            },
          ],
          destination: "/gallery/:path*",
        },
        // The markdown twin of every page (app/api/markdown). These come
        // after the section rules on purpose: beforeFiles rewrites chain, so
        // by here craft.mxkaske.dev/post/x is already /craft/post/x, which
        // is the path the markdown route resolves.
        //
        // By suffix: /craft/post/x.md, and /index.md for a front page.
        {
          source: "/:path*\\.md",
          destination: "/api/markdown/:path*",
        },
        // By content negotiation. /api is skipped because the rule above has
        // already sent a `.md` request there, and it must not be sent twice.
        {
          source: `/:path((?!(?:api|assets|_next)(?:/|$))${NOT_A_PAGE}.+)`,
          destination: "/api/markdown/:path",
          has: [{ type: "header", key: "accept", value: ACCEPTS_MARKDOWN }],
        },
        // `.+` above needs at least one path character, so home gets its own.
        {
          source: "/",
          destination: "/api/markdown",
          has: [{ type: "header", key: "accept", value: ACCEPTS_MARKDOWN }],
        },
      ],
    };
  },

  async redirects() {
    if (process.env.VERCEL_ENV !== "production") return [];

    return [
      {
        // If path starts with /craft and host does NOT include "craft" → redirect
        source: "/craft/:path*",
        destination: "https://craft.mxkaske.dev/:path*",
        permanent: false,
        // faithful to: !host.includes("craft")
        missing: [{ type: "host", value: ".*craft.*" }],
      },
      {
        // If path starts with /brew and host does NOT include "brew" → redirect
        source: "/brew/:path*",
        destination: "https://brew.mxkaske.dev/:path*",
        permanent: false,
        // faithful to: !host.includes("brew")
        missing: [{ type: "host", value: ".*brew.*" }],
      },
      {
        // If path starts with /gallery and host does NOT include "gallery" → redirect
        source: "/gallery/:path*",
        destination: "https://gallery.mxkaske.dev/:path*",
        permanent: false,
        // faithful to: !host.includes("gallery")
        missing: [{ type: "host", value: ".*gallery.*" }],
      },
    ];
  },
};

module.exports = withContentCollections(nextConfig);
