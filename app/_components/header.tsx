"use client";

import { cn } from "@/lib/utils";
import { Name } from "./name";
import { Link } from "@/components/mdx/link";
import { Fragment, useEffect } from "react";
import { useState } from "react";

function subdomain() {
  if (typeof window === "undefined") {
    return null;
  }

  const host = window.location.host;
  const subdomain = host.split(".")[0];
  return subdomain;
}

const level = [
  {
    name: "Home",
    href: "https://www.mxkaske.dev",
    active: "www",
  },
  {
    name: "Craft",
    href: "https://craft.mxkaske.dev",
    active: "craft",
  },
  {
    name: "Brew",
    href: "https://brew.mxkaske.dev",
    active: "brew",
  },
  {
    name: "Gallery",
    href: "https://gallery.mxkaske.dev",
    active: "gallery",
  },
];

export function Header({
  className,
  ...props
}: React.PropsWithChildren<React.HTMLAttributes<HTMLElement>>) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    setActive(subdomain() ?? null);
  }, []);

  return (
    <header
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2",
        className,
      )}
      {...props}
    >
      <Name />
      <nav>
        {level.map((item, index) => (
          <Fragment key={item.name}>
            <Link
              href={item.href}
              aria-current={active === item.active ? "page" : undefined}
              // Vertical padding on an inline link grows the tap target, not the line.
              className="py-2 aria-[current=page]:font-bold aria-[current=page]:no-underline"
              internal
            >
              {item.name}
            </Link>
            {index < level.length - 1 && (
              <span className="mx-2 text-muted-foreground" aria-hidden>
                |
              </span>
            )}
          </Fragment>
        ))}
      </nav>
    </header>
  );
}
