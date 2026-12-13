/**
 * What the site says about itself, kept apart from how a page draws it: the
 * HTML pages and their markdown twins (lib/markdown.ts) read the same lists,
 * so the two cannot drift.
 */

export type SectionKey = "home" | "craft" | "brew" | "gallery";

/** In production every section but home is its own subdomain. */
export const SECTIONS: Record<
  SectionKey,
  { name: string; url: string; tagline: string; about: string }
> = {
  home: {
    name: "mxkaske.dev",
    url: "https://www.mxkaske.dev",
    tagline: "Never. Stop. Building.",
    about: "Who Maximilian Kaske is and what he is building.",
  },
  craft: {
    name: "craft.mxkaske.dev",
    url: "https://craft.mxkaske.dev",
    tagline: "Never. Stop. Crafting.",
    about: "UI components, each with a live demo and its source code.",
  },
  brew: {
    name: "brew.mxkaske.dev",
    url: "https://brew.mxkaske.dev",
    tagline: "Never. Stop. Brewing.",
    about: "Brewing thoughts: short notes that are still forming.",
  },
  gallery: {
    name: "gallery.mxkaske.dev",
    url: "https://gallery.mxkaske.dev",
    tagline: "Never. Stop. Looking.",
    about: "Photographs, with where and on what they were taken.",
  },
};

export type SiteLink = {
  label: string;
  href: string;
  year?: number;
  note?: string;
  /** A link to this site that only looks external (a section's subdomain). */
  internal?: boolean;
};

// Newest first. The year is when it first shipped, not when it last changed.
export const building: SiteLink[] = [
  { label: "auditlog.dev", href: "https://auditlog.dev", year: 2026 },
  {
    label: "template.openstatus.dev",
    href: "https://template.openstatus.dev",
    year: 2025,
  },
  {
    label: "light.openstatus.dev",
    href: "https://light.openstatus.dev",
    year: 2024,
  },
  {
    label: "data-table.openstatus.dev",
    href: "https://data-table.openstatus.dev",
    year: 2024,
  },
  {
    label: "time.openstatus.dev",
    href: "https://time.openstatus.dev",
    year: 2023,
  },
  {
    label: "openstatus.dev",
    href: "https://openstatus.dev",
    year: 2023,
    note: "co-founder",
  },
  {
    label: "craft.mxkaske.dev",
    href: "https://craft.mxkaske.dev",
    internal: true,
    year: 2023,
  },
];

export const socials: SiteLink[] = [
  { label: "GitHub", href: "https://github.com/mxkaske" },
  { label: "X (formerly Twitter)", href: "https://x.com/mxkaske" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mxkaske" },
  { label: "BlueSky", href: "https://bsky.app/profile/mxkaske.dev" },
];

// Newest first, like the rest of the site. The design these replaced is v3.
export const versions: SiteLink[] = [
  { label: "v3.mxkaske.dev", href: "https://v3.mxkaske.dev", year: 2023 },
  { label: "v2.mxkaske.dev", href: "https://v2.mxkaske.dev", year: 2022 },
  { label: "v1.mxkaske.dev", href: "https://v1.mxkaske.dev", year: 2020 },
];
