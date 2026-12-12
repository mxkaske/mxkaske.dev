"use client";

import Link from "next/link";
import * as React from "react";

// "mxkaske" with the letters it abbreviates, in the order they are typed.
const BEFORE_X = "a";
const AFTER_X = "[imilian] ";
const TOTAL = BEFORE_X.length + AFTER_X.length;
const STEP_MS = 28;

/**
 * The site name. At rest it is the handle, plain and bold. On hover (or
 * keyboard focus) it types out what the handle stands for and what to call
 * him: max[imilian] kaske, one character every 28ms, deleted again on leave.
 * "max" and "kaske" stay bold; the bracketed part is muted, the usual way of
 * writing what may be left out.
 *
 * The count walks towards its target one character at a time, so leaving
 * halfway just turns it around. A tap never counts as hover, and with reduced
 * motion the name swaps at once instead of typing.
 */
export function Name() {
  const [engaged, setEngaged] = React.useState(false);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    const target = engaged ? TOTAL : 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(target);
      return;
    }
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c === target) {
          window.clearInterval(id);
          return c;
        }
        return c + (c < target ? 1 : -1);
      });
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [engaged]);

  return (
    <Link
      href="/"
      // The label stays the handle; the typing is for the eye only.
      aria-label="mxkaske"
      className="whitespace-pre py-2 font-bold"
      onMouseEnter={() =>
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        setEngaged(true)
      }
      onMouseLeave={() => setEngaged(false)}
      onFocus={(e) =>
        e.currentTarget.matches(":focus-visible") && setEngaged(true)
      }
      onBlur={() => setEngaged(false)}
    >
      <span aria-hidden>
        m{BEFORE_X.slice(0, count)}x
        <span className="font-normal text-muted-foreground">
          {AFTER_X.slice(0, Math.max(0, count - BEFORE_X.length))}
        </span>
        kaske
      </span>
    </Link>
  );
}
