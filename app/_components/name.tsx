import * as React from "react";
import { Link } from "@hamur/adapter-react";

// "mxkaske" with the letters it abbreviates, in the order they are typed.
const BEFORE_X = "a";
const AFTER_X = "[imilian] ";
const TOTAL = BEFORE_X.length + AFTER_X.length;
const STEP_MS = 28;
// How many steps a bracket spends as a random symbol before it settles. The
// head runs this far past the end so the closing bracket gets to settle too.
const SCRAMBLE = 4;
// Light symbols only: a "[" is a thin stroke, and an "@" or "#" standing in
// for it would flash dark on every step.
const SYMBOLS = "*-+/!";

// The typed slice of `text`. Letters type plainly; a bracket past `settled`
// is still a random symbol.
function reveal(text: string, typed: number, settled: number) {
  let out = "";
  for (let i = 0; i < Math.min(typed, text.length); i++) {
    const char = text[i];
    if (i < settled || !/[[\]]/.test(char)) out += char;
    else out += SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  }
  return out;
}

/**
 * The site name. At rest it is the handle, plain and bold. On hover (or
 * keyboard focus) it types out what the handle stands for and what to call
 * him: max[imilian] kaske, one character every 28ms, deleted again on leave.
 * The letters type plainly; the two brackets land as a random symbol and
 * shuffle for a few steps before the real one shows.
 * "max" and "kaske" stay bold; the bracketed part is muted, the usual way of
 * writing what may be left out.
 *
 * The count walks towards its target one character at a time, so leaving
 * halfway just turns it around, and deleting never scrambles. A tap never
 * counts as hover, and with reduced motion the name swaps at once instead of
 * typing.
 */
export function Name() {
  const [engaged, setEngaged] = React.useState(false);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    const target = engaged ? TOTAL + SCRAMBLE : 0;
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
        // On the way out, drop the settle overrun first: deleting starts at
        // the last character, not after a pause.
        return c < target ? c + 1 : Math.min(c, TOTAL) - 1;
      });
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [engaged]);

  // Only the way in scrambles; on the way out every letter left is settled.
  const typed = Math.min(count, TOTAL);
  const settled = engaged ? count - SCRAMBLE : typed;

  return (
    <Link
      to="/"
      // The label stays the handle; the typing is for the eye only.
      aria-label="mxkaske"
      // Pressed, it inverts like every other link; the padding is tap
      // target, so the block is clipped to the text.
      className="whitespace-pre py-2 font-bold active:reverse-video active:bg-clip-content"
      onMouseEnter={() =>
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        setEngaged(true)
      }
      onMouseLeave={() => setEngaged(false)}
      onFocus={(e: React.FocusEvent<HTMLAnchorElement>) =>
        e.currentTarget.matches(":focus-visible") && setEngaged(true)
      }
      onBlur={() => setEngaged(false)}
    >
      <span aria-hidden>
        m{reveal(BEFORE_X, typed, settled)}x
        <span className="font-normal text-muted-foreground">
          {reveal(AFTER_X, typed - BEFORE_X.length, settled - BEFORE_X.length)}
        </span>
        kaske
      </span>
    </Link>
  );
}
