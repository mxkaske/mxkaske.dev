"use client";

import { usePathname } from "next/navigation";

/**
 * The 404, told the way a shell would: the command that was tried, and what
 * came back. The path keeps the case it was typed in and wraps anywhere, as
 * it can be any length.
 */
export function NoSuchPath() {
  const pathname = usePathname();
  const path = <span className="break-all normal-case">{pathname}</span>;

  return (
    <>
      <p>
        <span aria-hidden className="select-none text-muted-foreground">
          ${" "}
        </span>
        cd {path}
      </p>
      <p className="text-muted-foreground">
        cd: no such file or directory: {path}
      </p>
    </>
  );
}
