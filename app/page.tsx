import { Metadata } from "next";
import {
  Entry,
  EntryDate,
  EntryList,
  EntryNote,
  EntryTitle,
} from "@/components/content/entry";
import { InlineList } from "@/components/content/inline-list";
import { PageHeaderTitle } from "@/components/content/page-header";
import { Rule } from "@/components/content/rule";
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
      <PageHeaderTitle className="mb-6">Never. Stop. Building.</PageHeaderTitle>
      <p className="text-pretty text-muted-foreground">
        I&apos;m the co-founder of{" "}
        <Link href="https://openstatus.dev">openstatus.dev</Link>, the open
        source status page, uptime monitoring and incident response platform.
      </p>
      <div className="mt-6 space-y-6">
        <Rule />
        <section>
          <h2 className="text-muted-foreground">Building</h2>
          <EntryList>
            {links.map(({ year, note, children, ...props }) => (
              <Entry key={props.href} {...props}>
                <EntryDate>{year}</EntryDate>
                <EntryTitle>{children}</EntryTitle>
                {note ? <EntryNote>{note}</EntryNote> : null}
              </Entry>
            ))}
          </EntryList>
        </section>
        <Rule />
        <section>
          <h2 className="text-muted-foreground">Sharing</h2>
          <InlineList>
            {socials.map((props) => (
              <Link key={props.href} {...props} />
            ))}
          </InlineList>
        </section>
        <Rule />
        <section>
          <h2 className="text-muted-foreground">Versioning</h2>
          <EntryList>
            {versions.map(({ year, children, ...props }) => (
              <Entry key={props.href} {...props}>
                <EntryDate>{year}</EntryDate>
                <EntryTitle>{children}</EntryTitle>
              </Entry>
            ))}
          </EntryList>
        </section>
        <Rule />
        <section>
          <h2 className="text-muted-foreground">Newsletter</h2>
          <NewsletterForm />
        </section>
      </div>
    </BasicLayout>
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
