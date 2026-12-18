import React from "react";
import { type VariantProps, cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Link as HamurLink } from "@hamur/adapter-react";

/**
 * Links wear underlines; the underline darkens on hover. Pressed, a link
 * flips to reverse video like a button does (clipped to the text, so a
 * padded tap target does not light up).
 *
 * default  the link itself is the underlined text.
 * group    a link that wraps a whole row (date, title, comment). It owns the
 *          hover and the press but draws nothing of its own.
 * label    the underlined text inside a `group` link.
 */
const linkVariants = cva("text-foreground", {
  variants: {
    variant: {
      default:
        "underline decoration-muted-foreground/50 underline-offset-[3px] hover:decoration-foreground active:reverse-video active:bg-clip-content active:no-underline",
      group: "group no-underline",
      label:
        "underline decoration-muted-foreground/50 underline-offset-[3px] group-hover:decoration-foreground group-active:reverse-video group-active:no-underline",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface LinkProps
  extends
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
    VariantProps<typeof linkVariants> {
  href?: string;
  /**
   * Forcing the link to be considered internal.
   * @example https://craft.mxkaske.dev should be considered internal
   */
  internal?: boolean;
}

function Link({
  className,
  variant,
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

  if (!isInternal) {
    return (
      <a
        className={cn(linkVariants({ variant }), className)}
        href={href}
        {...externalLinkProps}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <HamurLink
      className={cn(linkVariants({ variant }), className)}
      to={href ?? ""}
      {...props}
    >
      {children}
    </HamurLink>
  );
}

export { Link, linkVariants };
