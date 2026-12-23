import css from "@hamur/css";
import image from "@hamur/image";
import { defineConfig } from "hamur";
import { head, type Metadata } from "./lib/metadata";
import contentCollections from "./modules/content-collections";

const metadata: Metadata = {
  title: "mxkaske.dev",
  description: "Never. Stop. Crafting.",
  metadataBase: new URL("https://mxkaske.dev"),
  twitter: {
    images: [`/api/og`],
    card: "summary_large_image",
    title: "mxkaske.dev",
    description: "Never. Stop. Crafting.",
  },
  openGraph: {
    type: "website",
    images: [`/api/og`],
    title: "mxkaske.dev",
    description: "Never. Stop. Crafting.",
  },
};

// A section on another host is sent to its own subdomain, faithful to
// `!host.includes("craft")`. Only in production: a preview or localhost
// serves every section from its folder.
const SECTIONS = ["craft", "brew", "gallery"] as const;

const sectionRedirects =
  process.env.VERCEL_ENV === "production"
    ? Object.fromEntries(
        SECTIONS.map((section) => [
          `/${section}/**`,
          [
            {
              when: { missing: [{ type: "host", value: `.*${section}.*` }] },
              redirect: `https://${section}.mxkaske.dev/**`,
            },
          ],
        ]),
      )
    : {};

export default defineConfig(() => ({
  framework: "react",
  use: [
    css(),
    image({
      // Where the photo page's column stops growing.
      screens: { content: 920 },
      presets: {
        // The default is 75, which visibly smears rock and foliage detail once
        // you look closely. Photographs are the whole point here, so pay the
        // bytes.
        photo: { modifiers: { quality: 90 } },
      },
    }),
    contentCollections(),
  ],
  app: {
    // Pages ship HTML and CSS; only the live demos (app/islands) load React.
    hydrate: "islands",
    speculationRules: { prefetch: "moderate" },
    head: {
      ...head(metadata),
      htmlAttrs: { lang: "en" },
      bodyAttrs: { class: "font-sans antialiased" },
      // components/theme/apply-theme.ts sets them before the first paint.
      hydrationSafe: ["class", "style"],
    },
  },
  routeRules: sectionRedirects,
  build: {
    // It reads its wasm and fallback font from its own folder at run time.
    external: ["@vercel/og"],
  },
}));
