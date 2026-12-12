import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { generateServerActionPromise } from "@/lib/promise";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { unsubscribe } from "./action";
import { DialogTriggerProps } from "@radix-ui/react-dialog";

/**
 * The field is a line to write on; the button is a bracketed word, like
 * every button on the site. Shared with the subscribe form. 16px below `sm` so iOS Safari
 * doesn't zoom in on focus.
 */
export const fieldClassName =
  "w-full min-w-0 rounded-none border-0 border-b border-muted-foreground/50 bg-transparent px-0 py-1 text-base placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:outline-none sm:text-sm";
export const buttonClassName =
  "bracketed -my-2 shrink-0 py-2 disabled:text-muted-foreground";

export function UnsubscribeDialog(props: DialogTriggerProps) {
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget as typeof event.currentTarget & {
      email: HTMLInputElement;
    };
    const values = { email: form.email.value };

    startTransition(() => {
      toast.promise(generateServerActionPromise(unsubscribe(values)), {
        success: (value) => {
          setOpen(false);
          return (
            value?.message ??
            "Unsubscribed! Feel free to subscribe again at any time."
          );
        },
        loading: "Unsubscribing...",
        error: (error) => {
          if (error instanceof Error) return error.message;
          return "Something went wrong. Please try again.";
        },
      });
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="bracketed text-foreground" {...props}>
        unsubscribe
      </DialogTrigger>
      {/* Portalled to <body>, outside the page column, so it restates the
          column's type. */}
      <DialogContent className="font-mono text-sm leading-6 sm:rounded-none">
        <DialogHeader>
          <DialogTitle className="text-sm font-bold leading-6">
            Unsubscribe from the Newsletter
          </DialogTitle>
          <DialogDescription className="leading-6">
            No hard feelings! Enter your email to unsubscribe. You can always
            subscribe again later.
          </DialogDescription>
        </DialogHeader>
        <form id="unsubscribe" onSubmit={handleSubmit}>
          <label htmlFor="unsubscribe-email" className="sr-only">
            Email
          </label>
          <input
            id="unsubscribe-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="max@openstatus.dev"
            className={fieldClassName}
            required
          />
        </form>
        <DialogFooter>
          <button
            form="unsubscribe"
            type="submit"
            disabled={isPending}
            className={buttonClassName}
          >
            unsubscribe
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
