import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import React from "react";
import { cn } from "@/lib/utils";

export interface LinkProps
  extends
    Omit<NextLinkProps, "href">,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof NextLinkProps> {
  href?: string;
  /**
   * Forcing the link to be considered internal.
   * @example https://craft.mxkaske.dev should be considered internal
   */
  internal?: boolean;
}

export function Link({
  className,
  href,
  internal,
  children,
  ...props
}: LinkProps) {
  const internalLink = href?.toString().startsWith("/");
  const internalHash = href?.toString().startsWith("#");
  const isInternal = internal || internalLink || internalHash;
  const externalLinkProps = !isInternal
    ? { target: "_blank", rel: "noreferrer" }
    : undefined;

  const Anchor = !isInternal ? "a" : NextLink;

  return (
    <Anchor
      className={cn(
        "text-foreground underline decoration-muted-foreground/50 underline-offset-[3px] hover:decoration-foreground",
        className,
      )}
      // @ts-ignore FIXME: Url only works in NextLink
      href={href}
      {...externalLinkProps}
      {...props}
    >
      {children}
    </Anchor>
  );
}
