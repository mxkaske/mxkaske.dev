import { redirect } from "hamur/app";
import { defineHandler, getRequestURL } from "hamur/server";
import { z } from "zod";

export const submitEmail = defineHandler({
  input: z.object({ email: z.string().optional() }),
  async handler({ email }, { event }) {
    if (email) {
      // connect to database and store email
      await wait(2000);
      // The section's subdomain serves /craft as its root.
      const prefix = getRequestURL(event).hostname.startsWith("craft.")
        ? ""
        : "/craft";
      const to: string = `${prefix}/post/server-action-experimental-hook?form=success&email=${email}`;
      return redirect(to);
    }
    return;
  },
});

const wait = (milliseconds: number): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, milliseconds);
  });
};
