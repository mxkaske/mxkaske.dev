import { notFoundMarkdown, resolveMarkdown } from "../../../../lib/markdown";

/**
 * next.config.js rewrites `<path>.md`, and any page requested with
 * `Accept: text/markdown`, to this route. The second case makes the body one
 * of two representations of the same URL, so `Vary: Accept` keeps a cache
 * from handing markdown to a browser that asked for HTML, or the reverse.
 */
const HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  Vary: "Accept, Accept-Encoding",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const { path = [] } = await params;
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
}
