/**
 * Puts the theme on <html>. It also runs as an inline script in <head>, before
 * the first paint, so it may only use its own variables.
 */
export function applyTheme(theme?: string) {
  let value: string | null | undefined = theme;
  try {
    value ??= localStorage.getItem("theme");
  } catch {}
  const dark =
    value === "dark" ||
    (value !== "light" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  const { classList, style } = document.documentElement;
  classList.toggle("dark", dark);
  classList.toggle("light", !dark);
  style.colorScheme = dark ? "dark" : "light";
}
