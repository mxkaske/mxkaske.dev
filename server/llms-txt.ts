import { defineHandler } from "hamur/server";
import { llmsTxt } from "../lib/markdown";

// Everything in it comes from the content collections, so it only changes
// with a deploy.
export const llms = defineHandler({
  route: "/llms.txt",
  method: "GET",
  raw: true,
  handler: () =>
    new Response(llmsTxt(), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control":
          "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
      },
    }),
});
