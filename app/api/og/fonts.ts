/**
 * An image is rendered on the server, so it cannot borrow the visitor's system
 * mono the way the pages do. JetBrains Mono (OFL) stands in for it here only.
 */
// Each URL is spelled out: the bundler only picks up an asset when
// `new URL(literal, import.meta.url)` has a literal it can read.
const load = (url: URL) => fetch(url).then((res) => res.arrayBuffer());

const files = Promise.all([
  load(
    new URL(
      "../../../public/fonts/JetBrainsMono-400-normal.woff",
      import.meta.url,
    ),
  ),
  load(
    new URL(
      "../../../public/fonts/JetBrainsMono-700-normal.woff",
      import.meta.url,
    ),
  ),
  load(
    new URL(
      "../../../public/fonts/JetBrainsMono-400-italic.woff",
      import.meta.url,
    ),
  ),
]);

export async function fonts() {
  const [regular, bold, italic] = await files;
  return [
    {
      name: "mono",
      data: regular,
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "mono",
      data: bold,
      weight: 700 as const,
      style: "normal" as const,
    },
    {
      name: "mono",
      data: italic,
      weight: 400 as const,
      style: "italic" as const,
    },
  ];
}

/** The site's dark theme: background 5%, foreground 91%, muted 60%. */
export const COLORS = {
  background: "rgb(13, 13, 13)",
  foreground: "rgb(232, 232, 232)",
  muted: "rgb(153, 153, 153)",
};
