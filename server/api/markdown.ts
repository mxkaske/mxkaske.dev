import { rewrite } from "hamur/app";
import {
  defineHandler,
  defineMiddleware,
  getRequestHeader,
  getRouterParam,
} from "hamur/server";
import { notFoundMarkdown, resolveMarkdown } from "../../lib/markdown";

// `text/markdown` anywhere in Accept, unless its q-value is 0 (an explicit
// refusal; `q=0.5` and friends still count).
const ACCEPTS_MARKDOWN = /text\/markdown(?!\s*;\s*q=0(?:\.0*)?\s*(?:,|$))/;

// Files, not pages: the markdown route has no representation for them.
const NOT_A_PAGE =
  /\.(?:txt|xml|json|ico|png|jpe?g|svg|webp|gif|js|css|map|woff2?|webmanifest|pdf)$/;

// The API, static files and the app's own bundles are no pages either.
const NOT_A_PAGE_PATH = /^\/(?:api|assets|_hamur)(?:\/|$)/;

/**
 * The markdown twin of every page, sent to the route below. This runs after
 * app/reroute.ts, so craft.mxkaske.dev/post/x is already /craft/post/x,
 * which is the path the markdown route resolves.
 */
export const markdownTwin = defineMiddleware(({ event }) => {
  const { pathname } = event.url;

  // By suffix: /craft/post/x.md, and /index.md for a front page.
  const suffix = /^(.*)\.md$/.exec(pathname);
  if (suffix) return rewrite(`/api/markdown${suffix[1]}`);

  // By content negotiation.
  const accept = getRequestHeader(event, "accept") ?? "";
  if (
    ACCEPTS_MARKDOWN.test(accept) &&
    !NOT_A_PAGE_PATH.test(pathname) &&
    !NOT_A_PAGE.test(pathname)
  ) {
    return rewrite(
      pathname === "/" ? "/api/markdown" : `/api/markdown${pathname}`,
    );
  }
});

/**
 * `<path>.md`, and any page requested with `Accept: text/markdown`, are
 * rewritten to this route. The second case makes the body one of two
 * representations of the same URL, so `Vary: Accept` keeps a cache from
 * handing markdown to a browser that asked for HTML, or the reverse.
 */
const HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  Vary: "Accept, Accept-Encoding",
};

export const markdown = defineHandler({
  route: "/api/markdown/**:path?",
  method: "GET",
  raw: true,
  handler(_, { event }) {
    const param = getRouterParam(event, "path") ?? [];
    const path = (Array.isArray(param) ? param : param.split("/")).filter(
      Boolean,
    );
    const markdown = resolveMarkdown(path);

    if (markdown === null) {
      return new Response(notFoundMarkdown(`/${path.join("/")}`), {
        status: 404,
        headers: { ...HEADERS, "Cache-Control": "public, max-age=60" },
      });
    }

    // The content only changes with a deploy, which clears the CDN.
    return new Response(markdown, {
      headers: {
        ...HEADERS,
        "Cache-Control":
          "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
      },
    });
  },
});
