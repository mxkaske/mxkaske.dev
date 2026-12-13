import { redirect } from "hamur/app";
import { defineHandler } from "hamur/server";
import { z } from "zod";

const prefix = process.env.NODE_ENV === "development" ? "/craft" : "";

export const submitEmail = defineHandler({
  input: z.object({ email: z.string().optional() }),
  async handler({ email }) {
    if (email) {
      // connect to database and store email
      await wait(2000);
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
