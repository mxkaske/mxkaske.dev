import { Redis } from "@upstash/redis";
import { defineHandler } from "hamur/server";

const redis = Redis.fromEnv();

export const unsubscribeLink = defineHandler({
  route: "/api/unsubscribe",
  method: "GET",
  raw: true,
  async handler(_, { event }) {
    const searchParms = event.url.searchParams;
    const email = searchParms.get("email");

    if (email) {
      await redis.lrem("newsletter", 1, email.toLowerCase());
      return new Response(`Unsubscribed "${email}".`);
    }

    return new Response("Please provide an email to unsubscribe.");
  },
});
