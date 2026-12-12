"use client";

import { cn } from "@/lib/utils";
import { Name } from "./name";
import { Link } from "@/components/mdx/link";
import { Fragment } from "react";
import { usePathname } from "next/navigation";

function section(pathname: string | null) {
  const segment = pathname?.split("/")[1];
  return segment ? segment : "www";
}

const level = [
  {
    name: "Home",
    href: "/",
    active: "www",
  },
  {
    name: "Craft",
    href: "/craft",
    active: "craft",
  },
  {
    name: "Brew",
    href: "/brew",
    active: "brew",
  },
  {
    name: "Gallery",
    href: "/gallery",
    active: "gallery",
  },
];

export function Header({
  className,
  ...props
}: React.PropsWithChildren<React.HTMLAttributes<HTMLElement>>) {
  const active = section(usePathname());

  return (
    <header
      className={cn(
        "flex flex-wrap items-center justify-between gap-x-4 gap-y-1",
        className,
      )}
      {...props}
    >
      <div>
        <Name />
      </div>
      <div>
        {level.map((item, index) => (
          <Fragment key={item.name}>
            <Link
              href={item.href}
              className={cn(active === item.active && "decoration-foreground")}
              internal
            >
              {item.name}
            </Link>
            {index < level.length - 1 && (
              <span className="mx-2 text-muted-foreground">·</span>
            )}
          </Fragment>
        ))}
      </div>
    </header>
  );
}
