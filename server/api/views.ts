import { Redis } from "@upstash/redis";
import { ipAddress } from "@vercel/functions";
import { defineHandler, getCookie } from "hamur/server";

const redis = Redis.fromEnv();

export const getViews = defineHandler({
  route: "/api/views",
  method: "GET",
  raw: true,
  async handler(_, { event }) {
    const searchParams = event.url.searchParams;
    const hasSlug = searchParams.has("slug");
    const slug = hasSlug ? searchParams.get("slug") : undefined;

    if (!slug) {
      return new Response("0", { status: 200 });
    }

    // Degrade to 0 instead of a 500 when redis is unreachable (e.g. missing env
    // vars locally) — the client would otherwise parse the error page as NaN.
    const views = await redis
      .get<number>(["pageviews", "posts", slug].join(":"))
      .catch(() => 0);

    return new Response((views ?? 0).toString(), { status: 200 });
  },
});

export const postViews = defineHandler({
  route: "/api/views",
  method: "POST",
  raw: true,
  async handler(_, { event }) {
    const ip = ipAddress(event.request);
    const searchParams = event.url.searchParams;
    const hasSlug = searchParams.has("slug");
    const slug = hasSlug ? searchParams.get("slug") : undefined;
    const ignore = getCookie(event, "ignore-pageviews");

    if (ignore === "true") {
      return new Response("Ignored Counter", { status: 200 });
    }

    if (ip) {
      const buf = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(ip),
      );

      const hash = Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");

      const isNew = await redis.set(
        ["deduplicate", hash, slug].join(":"),
        true,
        {
          nx: true,
          ex: 24 * 60 * 60, // 1d
        },
      );

      if (!isNew) {
        return new Response("Already Increased Counter", { status: 200 });
      }
    }

    if (!slug) {
      return new Response("Slug Not Found", { status: 404 });
    }

    await redis.incr(["pageviews", "posts", slug].join(":"));
    return new Response("Increased Counter", { status: 202 });
  },
});
