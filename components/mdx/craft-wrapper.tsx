import { cn } from "../../lib/utils";
import * as React from "react";

interface CraftWrapperProps extends React.HTMLAttributes<HTMLDivElement> {}

// https://github.com/shadcn/ui/blob/9a6b9344213ccc9b21d2ce734c050a357259ba51/apps/www/lib/rehype-component.ts#L12
/**
 * The stage for a live demo. It sits inside serif prose inside a mono page, so
 * it resets to the sans 16px / 1.75 the demos were built in. The hairline
 * marks it as a working object rather than an illustration.
 */
export function CraftWrapper({
  className,
  children,
  ...props
}: CraftWrapperProps) {
  return (
    <div
      // TODO: make the height fixed and the box scrollable. That way, the container will have always the same size for different craft components. (which means avoid py/px)
      className={cn(
        "not-prose my-12 flex w-full flex-col items-center border px-8 py-8 font-sans text-base normal-case leading-7 sm:px-16 md:px-24",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
