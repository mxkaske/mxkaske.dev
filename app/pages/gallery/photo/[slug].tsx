import { allPhotos } from "../../../../.content-collections/generated";
import { BasicLayout } from "../../../_components/basic-layout";
import {
  PageHeader,
  PageHeaderMeta,
  PageHeaderTitle,
} from "../../../../components/content/page-header";
import { PaginationFooter } from "../../../../components/content/pagination-footer";
import { ViewsNumber } from "../../../../components/content/views-number";
import { linkVariants } from "../../../../components/mdx/link";
import { PhotoImage } from "../../../../components/gallery/photo-image";
import { formatDay } from "../../../../lib/formats";
import type { Metadata } from "next";
import { Content } from "../../../gallery/photo/[slug]/content";
import { notFound } from "hamur/app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const photo = allPhotos.find((p) => p.slug === slug);
  const og = `/api/og/gallery?slug=${slug}`;
  const description = photo ? `${photo.location} | ${photo.camera}` : undefined;

  return {
    metadataBase: new URL("https://gallery.mxkaske.dev"),
    // The markdown twin (see next.config.js), so agents need not guess the suffix.
    alternates: { types: { "text/markdown": `/photo/${slug}.md` } },
    title: photo?.title,
    description,
    twitter: {
      images: [og],
      card: "summary_large_image",
      title: photo?.title,
      description,
    },
    openGraph: {
      type: "article",
      images: [og],
      title: photo?.title,
      description,
      url: photo?.url,
    },
  };
}

export async function generateStaticParams() {
  return allPhotos.map((photo) => ({ slug: photo.slug }));
}

const sortedPhotos = [...allPhotos].sort((a, b) =>
  a.date.getTime() > b.date.getTime() ? -1 : 1,
);

/**
 * Every photo is capped at the height a 3:2 landscape reaches across the full
 * content width. Landscapes are unaffected; a portrait narrows to hold that
 * height rather than running a page and a half down the screen.
 */
const LANDSCAPE_RATIO = 3 / 2;

/**
 * Rounded up from what `max-w-2xl` less its padding actually measures. Only
 * feeds `sizes`, where guessing high costs a few bytes and guessing low costs
 * sharpness.
 */
const CONTENT_WIDTH = 640;

export default async function PhotoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const photoIndex = sortedPhotos.findIndex((p) => p.slug === slug);
  const photo = sortedPhotos[photoIndex];

  if (!photo) notFound();

  const prev = sortedPhotos[photoIndex - 1];
  const next = sortedPhotos[photoIndex + 1];

  // The cap has to be expressed as a width, since the frame keeps the photo's
  // own aspect ratio — and as a share of the container, so it holds at every
  // breakpoint without hard-coding the content width.
  const widthShare = (photo.width / photo.height / LANDSCAPE_RATIO) * 100;

  return (
    <BasicLayout>
      <article>
        <PageHeader>
          <PageHeaderTitle>{photo.title}</PageHeaderTitle>
          <PageHeaderMeta>
            <span>{formatDay(new Date(photo.date))}</span>
            {/* Same-origin, so `download` names the file the visitor gets
                instead of navigating them to the raw asset. */}
            <a
              href={photo.image}
              download={photo.image.split("/").pop()}
              className={linkVariants()}
            >
              Download
            </a>
            {/* Last: its width changes when the count arrives. */}
            <ViewsNumber />
          </PageHeaderMeta>
        </PageHeader>
        <div
          className="mx-auto w-full"
          style={{ maxWidth: `${widthShare.toFixed(2)}%` }}
        >
          <PhotoImage
            photo={photo}
            mode="resolve"
            priority
            sizes={`(min-width: 920px) ${Math.round((CONTENT_WIDTH * widthShare) / 100)}px, ${Math.round(widthShare)}vw`}
          />
        </div>
        {/* Same 10ch label column as the dates on the index pages. */}
        <dl className="my-6 grid grid-cols-[10ch_1fr] gap-x-[2ch] [&_dt]:text-muted-foreground">
          <dt>Location</dt>
          <dd>{photo.location}</dd>
          <dt>Camera</dt>
          <dd>{photo.camera}</dd>
        </dl>
        <Content photo={photo} />
        <PaginationFooter prev={prev} next={next} />
      </article>
    </BasicLayout>
  );
}
