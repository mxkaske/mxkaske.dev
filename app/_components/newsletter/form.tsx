"use client";

import { subscribe } from "./action";
import { useTransition } from "react";
import { toast } from "sonner";
import { generateServerActionPromise } from "@/lib/promise";
import { Button } from "@/components/content/button";
import { Input } from "@/components/content/input";
import { UnsubscribeDialog } from "./unsubscribe-dialog";

// How to avoid reseting the form: https://github.com/facebook/react/issues/29034#issuecomment-2398001316
// Send toast notification on submission: https://github.com/vercel/next.js/discussions/67660

export function NewsletterForm() {
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget as typeof event.currentTarget & {
      email: HTMLInputElement;
    };
    const values = { email: form.email.value };

    startTransition(() => {
      toast.promise(generateServerActionPromise(subscribe(values)), {
        success: (value) => {
          return value?.message ?? "Thanks for subscribing!";
        },
        loading: "Subscribing...",
        error: (error) => {
          if (error instanceof Error) return error.message;
          return "Something went wrong. Please try again.";
        },
      });
    });
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="flex items-baseline gap-[2ch]">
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
        <Button
          type="submit"
          size="flush"
          disabled={isPending}
          className="shrink-0"
        >
          Subscribe
        </Button>
      </form>
      <p className="max-w-lg text-xs leading-5 text-muted-foreground">
        Thanks for your trust. You will rarely receive an email from me. But
        when you do, it&apos;s worth it.{" "}
        <em className="text-foreground">
          Your email is stored in a simple redis db.
        </em>{" "}
        You can <UnsubscribeDialog /> at any time.
      </p>
    </div>
  );
}
