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
 * Types the name one character every 28ms and deletes it again on leave. The
 * letters type plainly; the two brackets land as a random symbol and shuffle
 * for a few steps before the real one shows.
 *
 * The count walks towards its target one character at a time, so leaving
 * halfway just turns it around, and deleting never scrambles. A tap never
 * counts as hover, and with reduced motion the name swaps at once instead of
 * typing.
 */
export default function name() {
  const link = document.querySelector<HTMLElement>("a[data-name]");
  const slots = link?.querySelectorAll("span > span");
  if (!link || slots?.length !== 2) return;
  const [before, after] = slots;

  let engaged = false;
  let count = 0;
  let timer: number | undefined;

  function draw() {
    // Only the way in scrambles; on the way out every letter left is settled.
    const typed = Math.min(count, TOTAL);
    const settled = engaged ? count - SCRAMBLE : typed;
    before.textContent = reveal(BEFORE_X, typed, settled);
    after.textContent = reveal(
      AFTER_X,
      typed - BEFORE_X.length,
      settled - BEFORE_X.length,
    );
  }

  function engage(value: boolean) {
    if (engaged === value) return;
    engaged = value;
    window.clearInterval(timer);
    const target = engaged ? TOTAL + SCRAMBLE : 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      count = target;
      draw();
      return;
    }
    timer = window.setInterval(() => {
      if (count === target) return window.clearInterval(timer);
      // On the way out, drop the settle overrun first: deleting starts at
      // the last character, not after a pause.
      count = count < target ? count + 1 : Math.min(count, TOTAL) - 1;
      draw();
    }, STEP_MS);
  }

  link.addEventListener("mouseenter", () => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      engage(true);
  });
  link.addEventListener("mouseleave", () => engage(false));
  link.addEventListener("focus", () => {
    if (link.matches(":focus-visible")) engage(true);
  });
  link.addEventListener("blur", () => engage(false));
  return () => window.clearInterval(timer);
}
