/* eslint-disable react/no-unescaped-entities */
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { submitEmail } from "#server";
import { SubmitButton } from "./submit-button";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { isRedirect } from "hamur/app";
import { toast } from "sonner";
import { Form as HamurForm, useRoute } from "@hamur/adapter-react";

export function Form() {
  return (
    <Suspense>
      <FormWithoutSuspense />
    </Suspense>
  );
}

export function FormWithoutSuspense() {
  const { fullPath } = useRoute();
  const [search, setSearch] = useState(
    () => new URL(fullPath, "http://x").search,
  );

  // Hamur 0.3.1 drops a handler's redirect inside an island, so it is followed here.
  const action = useMemo(() => {
    const { id, url, method } = submitEmail;
    const submit = async (...args: Parameters<typeof submitEmail>) => {
      try {
        return await submitEmail(...args);
      } catch (error) {
        if (isRedirect(error))
          setSearch(new URL(error.to, window.location.href).search);
        throw error;
      }
    };
    return Object.assign(submit, { id, url, method });
  }, []);

  const resetSearchParams = useCallback(() => {
    const params = new URLSearchParams(search);
    console.log({ params });
    params.delete("email");
    params.delete("form");
    setSearch(params.toString());
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}?${params.toString()}`,
    );
  }, [search]);

  useEffect(() => {
    const searchParams = new URLSearchParams(search);
    const form = searchParams.has("form") && searchParams.get("form");
    const email = searchParams.has("email") && searchParams.get("email");

    if (form === "success" && email) {
      toast("Joined Waitlist", {
        description: `Added ${email} to the fake waitlist.`,
      });
      resetSearchParams();
    }
  }, [search, resetSearchParams]);

  return (
    <HamurForm action={action} className="grid gap-1.5 w-full max-w-sm">
      <div className="grid gap-1.5 w-full">
        <div className="flex gap-1.5 items-end w-full">
          <div className="grid gap-1.5 w-full">
            <Label htmlFor="email">Email</Label>
            <Input
              required
              name="email"
              id="email"
              type="email"
              placeholder="me@domain.com"
            />
          </div>
          <SubmitButton />
        </div>
        <p className="text-xs text-muted-foreground">
          Enter any fake email schema.
        </p>
      </div>
    </HamurForm>
  );
}
