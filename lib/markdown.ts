import {
  allBrews,
  allCrafts,
  allPhotos,
} from "@/.content-collections/generated";
import { formatDay } from "@/lib/formats";
import {
  SECTIONS,
  type SiteLink,
  building,
  socials,
  versions,
} from "@/lib/site";

/**
 * The markdown twin of every page, for agents and anything else that would
 * rather read text than an app shell. Served by app/api/markdown, which
 * next.config.js routes to for `<path>.md` and for `Accept: text/markdown`.
 *
 * Links between pages of this site point at the `.md` twin, so a reader that
 * starts in markdown stays in markdown.
 */

const HOW_TO =
  "Every page on this site is also available as markdown: append `.md` to its URL (`/index.md` for a section's front page) or send `Accept: text/markdown`.";

const byNewest = <T extends { date: Date }>(items: T[]) =>
  [...items].sort((a, b) => b.date.getTime() - a.date.getTime());

const crafts = byNewest(allCrafts);
const brews = byNewest(allBrews);
const photos = byNewest(allPhotos);

/** `post.url` is the path on the section's own subdomain (`/post/slug`). */
const craftUrl = (post: { url: string }) => `${SECTIONS.craft.url}${post.url}`;
const brewUrl = (post: { url: string }) => `${SECTIONS.brew.url}${post.url}`;
const photoUrl = (photo: { url: string }) =>
  `${SECTIONS.gallery.url}${photo.url}`;

/** JSON strings are valid YAML, and survive a colon or a quote in a title. */
function frontmatter(fields: Record<string, string | undefined>) {
  const lines = Object.entries(fields)
    .filter((entry): entry is [string, string] => entry[1] !== undefined)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
  return `---\n${lines.join("\n")}\n---`;
}

/**
 * MDX to markdown. The posts are nearly markdown already; what is not is the
 * live demo at the top of a craft (a component, so nothing to read: it becomes
 * a pointer to the page that runs it) and the odd styled `<span>`. Code fences
 * are left exactly as written, JSX and all.
 */
function mdxToMarkdown(mdx: string, demoUrl?: string) {
  return mdx
    .split(/(^```[\s\S]*?^```[^\n]*$)/m)
    .map((part, index) => {
      if (index % 2 === 1) return part;
      return part
        .replace(/^<CraftWrapper>[\s\S]*?^<\/CraftWrapper>\s*$/gm, () =>
          demoUrl ? `> Live demo: ${demoUrl}\n` : "",
        )
        .replace(/<\/?span[^>]*>/g, "");
    })
    .join("")
    .trim();
}

function linkList(items: SiteLink[]) {
  return items
    .map(({ label, href, year, note }) =>
      ["-", year, `[${label}](${href})${note ? `: ${note}` : ""}`]
        .filter(Boolean)
        .join(" "),
    )
    .join("\n");
}

function entryList(
  items: { title: string; description?: string; date: Date; href: string }[],
) {
  return items
    .map(
      ({ title, description, date, href }) =>
        `- ${formatDay(date)} [${title}](${href}.md)${description ? `: ${description}` : ""}`,
    )
    .join("\n");
}

const craftEntries = () =>
  entryList(crafts.map((post) => ({ ...post, href: craftUrl(post) })));
const brewEntries = () =>
  entryList(brews.map((post) => ({ ...post, href: brewUrl(post) })));
const photoEntries = () =>
  entryList(
    photos.map((photo) => ({
      title: photo.title,
      description: photo.location,
      date: photo.date,
      href: photoUrl(photo),
    })),
  );

function homeMarkdown() {
  const { home, craft, brew, gallery } = SECTIONS;
  return `# ${home.name}

> ${home.tagline}

Maximilian Kaske (mxkaske). I'm the co-founder of [openstatus.dev](https://openstatus.dev), the open source status page, uptime monitoring and incident response platform.

## Building

${linkList(building)}

## Sharing

${linkList(socials)}

## Versioning

${linkList(versions)}

## Sections

- [Craft](${craft.url}/index.md): ${craft.about}
- [Brew](${brew.url}/index.md): ${brew.about}
- [Gallery](${gallery.url}/index.md): ${gallery.about}

${HOW_TO}
`;
}

function listingMarkdown(
  section: "craft" | "brew" | "gallery",
  entries: string,
  count: string,
) {
  const { name, tagline, about } = SECTIONS[section];
  return `# ${name}

> ${tagline}

${about}

${entries}

${count}
`;
}

function postMarkdown(
  post: {
    title: string;
    description: string;
    date: Date;
    content: string;
    githubUrl?: string;
  },
  url: string,
) {
  return `${frontmatter({
    title: post.title,
    description: post.description,
    date: formatDay(post.date),
    url,
    source: post.githubUrl,
  })}

# ${post.title}

${mdxToMarkdown(post.content, url)}
`;
}

function photoMarkdown(photo: (typeof photos)[number]) {
  const url = photoUrl(photo);
  const image = `${SECTIONS.gallery.url}${photo.image}`;
  const text = mdxToMarkdown(photo.content);
  return `${frontmatter({
    title: photo.title,
    date: formatDay(photo.date),
    location: photo.location,
    camera: photo.camera,
    image,
    url,
  })}

# ${photo.title}

![${photo.alt}](${image})
${text ? `\n${text}\n` : ""}`;
}

/**
 * A dead link is where an agent most needs a way back, so the 404 is markdown
 * that points at the index of everything rather than a bare status line.
 */
export function notFoundMarkdown(pathname: string) {
  // The path is chosen by whoever sent the request and lands in a code span
  // an agent reads: percent-encoding keeps a backtick or newline from closing
  // it and injecting markdown of its own. `encodeURI` leaves `/` readable.
  return `# 404 Not Found

No page exists at \`${encodeURI(pathname)}\`.

- [Everything on this site](${SECTIONS.home.url}/llms.txt)
- [Home](${SECTIONS.home.url}/index.md)
- [Craft](${SECTIONS.craft.url}/index.md)
- [Brew](${SECTIONS.brew.url}/index.md)
- [Gallery](${SECTIONS.gallery.url}/index.md)

${HOW_TO}
`;
}

/**
 * The markdown for a path as the app sees it (`/craft/post/fancy-box`, the
 * section first, whatever the subdomain was), or null if there is no page.
 */
export function resolveMarkdown(segments: string[]): string | null {
  // `/index.md` is how a front page is asked for by suffix: "/.md" is no URL.
  const path = segments.at(-1) === "index" ? segments.slice(0, -1) : segments;
  const [section, kind, slug, ...rest] = path;
  if (rest.length) return null;

  if (!section) return homeMarkdown();

  if (!kind) {
    if (section === "craft")
      return listingMarkdown(
        "craft",
        craftEntries(),
        `${crafts.length} entries`,
      );
    if (section === "brew")
      return listingMarkdown("brew", brewEntries(), `${brews.length} entries`);
    if (section === "gallery")
      return listingMarkdown(
        "gallery",
        photoEntries(),
        `${photos.length} photos`,
      );
    return null;
  }

  if (!slug) return null;

  if (section === "craft" && kind === "post") {
    const post = crafts.find((item) => item.slug === slug);
    return post ? postMarkdown(post, craftUrl(post)) : null;
  }
  if (section === "brew" && kind === "post") {
    const post = brews.find((item) => item.slug === slug);
    return post ? postMarkdown(post, brewUrl(post)) : null;
  }
  if (section === "gallery" && kind === "photo") {
    const photo = photos.find((item) => item.slug === slug);
    return photo ? photoMarkdown(photo) : null;
  }
  return null;
}

/** https://llmstxt.org: the index of the whole site, on every subdomain. */
export function llmsTxt() {
  const { home, craft, brew, gallery } = SECTIONS;
  return `# ${home.name}

> The personal site of Maximilian Kaske (mxkaske), co-founder of openstatus.dev: UI components with live demos, short notes and photographs.

${HOW_TO}

## Home

- [${home.name}](${home.url}/index.md): ${home.about}

## Craft

${craft.about}

${craftEntries()}

## Brew

${brew.about}

${brewEntries()}

## Gallery

${gallery.about}

${photoEntries()}

## Optional

- [Source code of this site](https://github.com/mxkaske/mxkaske.dev)
- [openstatus.dev](https://openstatus.dev)
${linkList(socials)}
`;
}
