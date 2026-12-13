"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Anything that already has a use for the arrow keys: text fields, and the
// live demos (`.not-prose` is the demo frame) with their pickers, comboboxes
// and dialogs.
const BUSY =
  'input, textarea, select, [contenteditable="true"], [role="dialog"], [role="listbox"], [role="combobox"], [role="slider"], [role="radiogroup"], [role="tablist"], .not-prose';

/**
 * The arrows printed in the pagination (`<- newer`, `older ->`) are also the
 * keys: left and right follow the two links. Renders nothing.
 */
export function PaginationKeys({
  prev,
  next,
}: {
  prev?: string;
  next?: string;
}) {
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented) return;
      // With a modifier the arrows belong to the browser (back, forward,
      // jump to line end).
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)
        return;
      if (event.target instanceof Element && event.target.closest(BUSY)) return;

      const url =
        event.key === "ArrowLeft"
          ? prev
          : event.key === "ArrowRight"
            ? next
            : undefined;
      if (url) router.push(url);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router, prev, next]);

  return null;
}
