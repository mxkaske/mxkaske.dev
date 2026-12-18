/** Holds every photo that is still on its way behind its blur layer. */
export default function photoImage() {
  for (const image of document.querySelectorAll<HTMLImageElement>(
    "img[data-photo]",
  )) {
    if (image.complete) continue;
    image.dataset.loading = "";
    image.addEventListener("load", () => delete image.dataset.loading, {
      once: true,
    });
  }
}
