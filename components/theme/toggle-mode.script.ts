import { applyTheme } from "./apply-theme";

export default function toggleMode() {
  const buttons = document.querySelectorAll<HTMLButtonElement>(
    'button[name="theme"]',
  );
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let theme = stored();

  function stored() {
    try {
      return localStorage.getItem("theme") ?? "system";
    } catch {
      return "system";
    }
  }

  function mark() {
    for (const button of buttons)
      button.setAttribute("aria-pressed", String(button.value === theme));
  }

  function show() {
    // Colours switch at once instead of every element fading on its own.
    const still = document.createElement("style");
    still.textContent = "*,*::before,*::after{transition:none!important}";
    document.head.append(still);
    applyTheme(theme);
    mark();
    window.getComputedStyle(document.body).color;
    setTimeout(() => still.remove(), 1);
  }

  function onClick(event: MouseEvent) {
    theme = (event.currentTarget as HTMLButtonElement).value;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
    show();
  }

  function onStorage(event: StorageEvent) {
    if (event.key !== "theme") return;
    theme = stored();
    show();
  }

  mark();
  for (const button of buttons) button.addEventListener("click", onClick);
  system.addEventListener("change", show);
  window.addEventListener("storage", onStorage);
  return () => {
    for (const button of buttons) button.removeEventListener("click", onClick);
    system.removeEventListener("change", show);
    window.removeEventListener("storage", onStorage);
  };
}
