import { subscribe, unsubscribe } from "#server";
import { Form, useAction, useHead } from "@hamur/adapter-react";
import { Button } from "../../../components/content/button";
import { Comment } from "../../../components/content/comment";
import { Input } from "../../../components/content/input";
import newsletter from "./newsletter.script.ts?script";
import { UnsubscribeDialog, UnsubscribeTrigger } from "./unsubscribe-dialog";

const SUCCESS = {
  subscribe: "Thanks for subscribing!",
  unsubscribe: "Unsubscribed! Feel free to subscribe again at any time.",
};
const ERROR = "Something went wrong. Please try again.";

/** Works without JavaScript; newsletter.script.ts turns the answer into a toast. */
export function NewsletterForm() {
  const subscribed = useAction(subscribe);
  const unsubscribed = useAction(unsubscribe);
  const message =
    subscribed.error || unsubscribed.error
      ? ERROR
      : subscribed.state
        ? (subscribed.state.message ?? SUCCESS.subscribe)
        : unsubscribed.state
          ? (unsubscribed.state.message ?? SUCCESS.unsubscribe)
          : undefined;

  useHead({ script: [newsletter] });

  return (
    <>
      <div className="space-y-3">
        <Form
          action={subscribe}
          className="flex items-baseline gap-[2ch]"
          data-newsletter="/api/subscribe"
          data-loading="Subscribing…"
          data-success={SUCCESS.subscribe}
          data-error={ERROR}
        >
          <label htmlFor="subscribe-email" className="sr-only">
            Email
          </label>
          <Input
            id="subscribe-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="max@openstatus.dev"
            required
          />
          <Button type="submit" size="flush" className="shrink-0">
            Subscribe
          </Button>
        </Form>
        {message ? <p role="status">{message}</p> : null}
        <p>
          <Comment>
            You will rarely get an email, your address is stored in a simple
            redis db, and you can <UnsubscribeTrigger /> at any time.
          </Comment>
        </p>
      </div>
      <UnsubscribeDialog
        data-newsletter="/api/unsubscribe"
        data-loading="Unsubscribing…"
        data-success={SUCCESS.unsubscribe}
        data-error={ERROR}
      />
      {/* A popover, so it also shows above the open dialog. */}
      <div
        id="newsletter-toast"
        popover="manual"
        role="status"
        className="fixed inset-auto bottom-4 right-4 m-0 w-[calc(100%-2rem)] border bg-background p-4 text-[13px] font-medium leading-normal text-foreground duration-300 animate-in fade-in-0 slide-in-from-bottom-full empty:hidden sm:bottom-8 sm:right-8 sm:w-[356px]"
      />
    </>
  );
}
