import { Button } from "../../ui/button";
import { LoadingAnimation } from "./loading-animation";
import { useFormStatus } from "@hamur/adapter-react";

export function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-20 disabled:opacity-100"
    >
      {pending ? <LoadingAnimation /> : "Join"}
    </Button>
  );
}
