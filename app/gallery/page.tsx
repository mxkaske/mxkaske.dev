import { allPhotos } from "@/.content-collections/generated";
import { PageHeaderTitle } from "@/components/content/page-header";
import { PhotoImage } from "@/components/gallery/photo-image";
import { cn } from "@/lib/utils";
import { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { BasicLayout } from "../_components/basic-layout";

const TITLE = "gallery.mxkaske.dev";
const DESCRIPTION = "Never. Stop. Looking.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL("https://gallery.mxkaske.dev"),
  // The markdown twin (see next.config.js), so agents need not guess the suffix.
  alternates: { types: { "text/markdown": "/index.md" } },
  twitter: {
    images: [`/api/og?title=${TITLE}&description=${DESCRIPTION}`],
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  openGraph: {
    type: "website",
    images: [`/api/og?title=${TITLE}&description=${DESCRIPTION}`],
    title: TITLE,
    description: DESCRIPTION,
  },
};

// The first few tiles are above the fold — load them eagerly so they mostly
// skip the placeholder entirely and keep LCP fast.
const EAGER = 3;

const sortedPhotos = [...allPhotos].sort((a, b) =>
  a.date.getTime() > b.date.getTime() ? -1 : 1,
);

export default function Page() {
  return (
    <BasicLayout>
      <div>
        <PageHeaderTitle className="mb-6">
          Never. Stop. Looking.
        </PageHeaderTitle>
        {/* Tile height comes from the tile's own aspect ratio, not a fixed row
          track. A constant track height only matches the photo at one viewport
          width — everywhere else the column has grown or shrunk underneath it,
          and at two columns on a ~600px screen that turned every portrait into
          a landscape crop. Declaring the real ratio instead lets the row track
          follow the column.

          Rows still line up: a mixed row takes the tallest tile's height and
          `stretch` pulls the rest to match, which `object-cover` absorbs. At two
          columns the rows are uniform by construction — a pair of verticals, or
          one full-width horizontal — so those tiles are shown uncropped.

          `dense` backfills the holes. A vertical followed by a horizontal can't
          share a two-column row, so the horizontal wrapped and left the cell
          beside the vertical empty; dense pulls a later single-column tile up
          into it. It's a no-op at four columns, where the set already packs. */}
        <div className="grid grid-flow-row-dense grid-cols-2 gap-1 sm:grid-cols-4">
          {sortedPhotos.map((photo, index) => {
            const wide = photo.orientation === "horizontal";
            return (
              <Link
                key={photo.slug}
                href={photo.url}
                className={cn(
                  "group relative",
                  // Only the vertical tile declares a ratio, and that is what
                  // sizes the row. A grid item with an aspect ratio ignores
                  // `stretch` on whichever axis is auto — give the wide tile
                  // `aspect-[3/2]` too and it holds a shorter height than the
                  // row (ragged bottom edge); pin its height instead and the
                  // ratio drives the width, overflowing the span. With no ratio
                  // it stretches on both axes and `object-cover` takes the
                  // difference. Alone in a row — every horizontal at two
                  // columns — nothing sets a height, so it falls back to the
                  // photo's own 3:2.
                  wide ? "col-span-2" : "aspect-[2/3]",
                )}
              >
                <PhotoImage
                  photo={photo}
                  crop
                  priority={index < EAGER}
                  sizes={
                    wide
                      ? "(min-width: 640px) 330px, 100vw"
                      : "(min-width: 640px) 170px, 50vw"
                  }
                >
                  {/* The title, on a strip of the page's own background: one
                    line, so it covers 24px of the photo and no more. It is
                    there or it is not, with no transition. Hidden by opacity
                    rather than `display`, so it stays part of the link's
                    name for screen readers. */}
                  <p
                    className={cn(
                      "pointer-events-none absolute inset-x-0 bottom-0 truncate bg-background px-[1ch] opacity-0",
                      // Only where hover is real: a tap leaves a sticky hover
                      // behind, and the tile already leads to the page that
                      // has the title.
                      "[@media(hover:hover)]:group-hover:opacity-100",
                      // Keyboard users tab to the link, so mirror hover on focus.
                      "group-focus-visible:opacity-100",
                    )}
                  >
                    {photo.title}
                  </p>
                </PhotoImage>
              </Link>
            );
          })}
        </div>
        <p className="mt-6 text-muted-foreground">
          {sortedPhotos.length} photos
        </p>
      </div>
    </BasicLayout>
  );
}
