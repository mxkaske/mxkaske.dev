import { Metadata } from "next";
import { Fragment } from "react";
import { Link, LinkProps } from "@/components/mdx/link";
import { BasicLayout } from "./_components/basic-layout";
import { NewsletterForm } from "./_components/newsletter/form";

export const metadata: Metadata = {
  title: "mxkaske.dev",
  description: "Never. Stop. Building.",
  metadataBase: new URL("https://mxkaske.dev"),
  twitter: {
    images: [`/api/og`],
    card: "summary_large_image",
    title: "mxkaske.dev",
    description: "Never. Stop. Building.",
  },
  openGraph: {
    type: "website",
    images: [`/api/og`],
    title: "mxkaske.dev",
    description: "Never. Stop. Building.",
  },
};

export default function Home() {
  return (
    <BasicLayout>
      <h1 className="page-title mb-6 font-bold">Never. Stop. Building.</h1>
      <p className="mb-6 text-pretty text-muted-foreground">
        I&apos;m the co-founder of{" "}
        <Link href="https://openstatus.dev">openstatus.dev</Link>, the open
        source status page, uptime monitoring and incident response platform.
      </p>
      <div className="space-y-6">
        <section>
          <h2 className="text-muted-foreground">Building</h2>
          <ul>
            {links.map(({ year, note, ...props }) => (
              <li key={props.href}>
                <Row year={year} note={note} {...props} />
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-muted-foreground">Sharing</h2>
          <p>
            {socials.map((props, index) => (
              <Fragment key={props.href}>
                {index > 0 ? (
                  <span aria-hidden className="mx-[1ch] text-muted-foreground">
                    |
                  </span>
                ) : null}
                <Link {...props} />
              </Fragment>
            ))}
          </p>
        </section>
        <section>
          <h2 className="text-muted-foreground">Versioning</h2>
          <ul>
            {versions.map(({ year, ...props }) => (
              <li key={props.href}>
                <Row year={year} {...props} />
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-muted-foreground">Newsletter</h2>
          <NewsletterForm />
        </section>
      </div>
    </BasicLayout>
  );
}

/**
 * The whole line is the link, from the year to the end of the column; only
 * the name is underlined, so it still reads as the thing you are opening.
 */
function Row({
  year,
  note,
  children,
  ...props
}: LinkProps & { year: number; note?: string }) {
  return (
    <Link className="group flex gap-[2ch] no-underline" {...props}>
      <span className="text-muted-foreground">{year}</span>
      <span className="underline decoration-muted-foreground/50 underline-offset-[3px] group-hover:decoration-foreground">
        {children}
      </span>
      {note ? (
        <span className="text-muted-foreground">
          <span aria-hidden>{"// "}</span>
          {note}
        </span>
      ) : null}
    </Link>
  );
}

// Newest first. The year is when it first shipped, not when it last changed.
const links: (LinkProps & { year: number; note?: string })[] = [
  { children: "auditlog.dev", href: "https://auditlog.dev", year: 2026 },
  {
    children: "template.openstatus.dev",
    href: "https://template.openstatus.dev",
    year: 2025,
  },
  {
    children: "light.openstatus.dev",
    href: "https://light.openstatus.dev",
    year: 2024,
  },
  {
    children: "data-table.openstatus.dev",
    href: "https://data-table.openstatus.dev",
    year: 2024,
  },
  {
    children: "time.openstatus.dev",
    href: "https://time.openstatus.dev",
    year: 2023,
  },
  {
    children: "openstatus.dev",
    href: "https://openstatus.dev",
    year: 2023,
    note: "co-founder",
  },
  {
    children: "craft.mxkaske.dev",
    href: "https://craft.mxkaske.dev",
    internal: true,
    year: 2023,
  },
];

const socials: LinkProps[] = [
  { children: "GitHub", href: "https://github.com/mxkaske" },
  { children: "Twitter", href: "https://twitter.com/mxkaske" },
  { children: "LinkedIn", href: "https://linkedin.com/in/mxkaske" },
  { children: "BlueSky", href: "https://bsky.app/profile/mxkaske.dev" },
];

// Newest first, like the rest of the site. The design these replaced is v3.
const versions: (LinkProps & { year: number })[] = [
  {
    children: "v3.mxkaske.dev",
    href: "https://v3.mxkaske.dev",
    year: 2023,
  },
  {
    children: "v2.mxkaske.dev",
    href: "https://v2.mxkaske.dev",
    year: 2022,
  },
  {
    children: "v1.mxkaske.dev",
    href: "https://v1.mxkaske.dev",
    year: 2020,
  },
];
