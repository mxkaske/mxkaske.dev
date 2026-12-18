export default function views() {
  const element = document.querySelector<HTMLElement>("[data-views]");
  const slug = element?.dataset.views;
  if (!slug) return;

  fetch(`/api/views?slug=${slug}`)
    .then((res) => (res.ok ? res.text() : Promise.reject(res.status)))
    .then((res) => {
      const parsed = parseInt(res, 10);
      return Number.isFinite(parsed) ? parsed : 0;
    })
    .catch(() => 0)
    .then((value) => {
      element.textContent = `${new Intl.NumberFormat().format(value)} views`;
    });
  fetch(`/api/views?slug=${slug}`, { method: "POST" });
}
