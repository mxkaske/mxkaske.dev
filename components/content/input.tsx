import * as React from "react";

import { cn } from "../../lib/utils";

/**
 * The site's field: a line to write on, with a block cursor where the browser
 * can draw one (`caret-shape`; elsewhere the usual bar). 16px on touch devices (any width, an iPad
 * included) so iOS Safari doesn't zoom in on focus.
 */
const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  return (
    <input
      className={cn(
        "w-full min-w-0 rounded-none [caret-shape:block] border-0 border-b border-muted-foreground bg-transparent px-0 py-1 text-base placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:outline-none [@media(pointer:fine)]:text-sm",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
