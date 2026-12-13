import { useHead } from "@hamur/adapter-react";
import {
  Entry,
  EntryDate,
  EntryList,
  EntryTitle,
} from "../../components/content/entry";
import { InlineList } from "../../components/content/inline-list";
import { PageHeaderTitle } from "../../components/content/page-header";
import { Rule } from "../../components/content/rule";
import { Link } from "../../components/mdx/link";
import { head, type Metadata } from "../../lib/metadata";
import { building, socials, versions } from "../../lib/site";
import { BasicLayout } from "../_components/basic-layout";
import { NewsletterForm } from "../_components/newsletter/form";

const metadata: Metadata = {
  title: "mxkaske.dev",
  description: "Never. Stop. Building.",
  metadataBase: new URL("https://mxkaske.dev"),
  // The markdown twin (see server/api/markdown.ts), so agents need not guess the suffix.
  alternates: { types: { "text/markdown": "/index.md" } },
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
  useHead(head(metadata));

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
          <h2 className="section-title">Building</h2>
          <EntryList>
            {building.map(({ label, year, ...props }) => (
              <Entry key={props.href} {...props}>
                <EntryDate>{year}</EntryDate>
                <EntryTitle>{label}</EntryTitle>
              </Entry>
            ))}
          </EntryList>
        </section>
        <Rule />
        <section>
          <h2 className="section-title">Sharing</h2>
          <InlineList>
            {socials.map(({ label, href }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </InlineList>
        </section>
        <Rule />
        <section>
          <h2 className="section-title">Versioning</h2>
          <EntryList>
            {versions.map(({ label, year, ...props }) => (
              <Entry key={props.href} {...props}>
                <EntryDate>{year}</EntryDate>
                <EntryTitle>{label}</EntryTitle>
              </Entry>
            ))}
          </EntryList>
        </section>
        <Rule />
        <section>
          <h2 className="section-title">Newsletter</h2>
          <NewsletterForm />
        </section>
      </div>
    </BasicLayout>
  );
}
