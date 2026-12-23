/** Opens and closes the section menu of a phone; a link in it closes it. */
export default function header() {
  const button = document.querySelector('button[aria-controls="sections"]');
  const nav = document.getElementById("sections");

  const toggle = () =>
    button?.setAttribute(
      "aria-expanded",
      String(button.getAttribute("aria-expanded") !== "true"),
    );
  const close = (event: Event) => {
    if ((event.target as Element).closest("a"))
      button?.setAttribute("aria-expanded", "false");
  };

  button?.addEventListener("click", toggle);
  nav?.addEventListener("click", close);
  return () => {
    button?.removeEventListener("click", toggle);
    nav?.removeEventListener("click", close);
  };
}
