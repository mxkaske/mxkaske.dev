import { unsubscribe } from "#server";
import { Form } from "@hamur/adapter-react";
import { X } from "lucide-react";
import { Button } from "../../../components/content/button";
import { Input } from "../../../components/content/input";

/** `command` opens the dialog without JavaScript where browsers know it. */
export function UnsubscribeTrigger() {
  const open = { command: "show-modal", commandfor: "unsubscribe-dialog" };

  return (
    <Button type="button" size="text" aria-haspopup="dialog" {...open}>
      Unsubscribe
    </Button>
  );
}

/** The attributes go to its form (see newsletter.script.ts). */
export function UnsubscribeDialog(props: Record<`data-${string}`, string>) {
  return (
    <dialog
      id="unsubscribe-dialog"
      aria-labelledby="unsubscribe-title"
      aria-describedby="unsubscribe-description"
      className="w-full max-w-lg border bg-background normal-case text-foreground duration-200 backdrop:bg-black/80 open:animate-in open:fade-in-0 open:zoom-in-95"
    >
      <div className="relative grid gap-4 p-6">
        <div className="flex flex-col space-y-1.5 text-center sm:text-left">
          <h2
            id="unsubscribe-title"
            className="font-bold leading-6 tracking-tight"
          >
            Unsubscribe from the Newsletter
          </h2>
          <p id="unsubscribe-description" className="text-muted-foreground">
            No hard feelings! Enter your email to unsubscribe. You can always
            subscribe again later.
          </p>
        </div>
        <Form action={unsubscribe} id="unsubscribe" {...props}>
          <label htmlFor="unsubscribe-email" className="sr-only">
            Email
          </label>
          <Input
            id="unsubscribe-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="max@openstatus.dev"
            required
          />
        </Form>
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2">
          <Button form="unsubscribe" type="submit" size="flush">
            Unsubscribe
          </Button>
        </div>
        <form method="dialog" className="absolute right-4 top-4 flex">
          <button className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </button>
        </form>
      </div>
    </dialog>
  );
}
