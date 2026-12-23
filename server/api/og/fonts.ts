import geistMonoFile from "./fonts/GeistMono-Regular.ttf?inline";

/**
 * The cards are set in mono, like the site. The site itself uses the
 * reader's system mono, which cannot be bundled, so the cards carry Geist
 * Mono (SIL Open Font License) instead. Satori needs the file itself.
 */
const geistMono = fetch(geistMonoFile).then((res) => res.arrayBuffer());

export async function fonts() {
  return [
    {
      name: "Geist Mono",
      data: await geistMono,
      weight: 400 as const,
      style: "normal" as const,
    },
  ];
}
