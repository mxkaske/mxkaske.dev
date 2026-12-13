import { useAsyncData, useHead, useRoute } from "@hamur/adapter-react";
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
import { Content } from "../../../gallery/photo/[slug]/content";
import { head as metadataHead } from "../../../../lib/metadata";
import { getPhoto } from "#server";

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

type Item = Awaited<ReturnType<typeof getPhoto>>["item"];

const head = (photo: Item) => {
  const og = `/api/og/gallery?slug=${photo.slug}`;
  const description = `${photo.location} | ${photo.camera}`;

  return metadataHead({
    metadataBase: new URL("https://gallery.mxkaske.dev"),
    // The markdown twin (see server/api/markdown.ts), so agents need not guess the suffix.
    alternates: { types: { "text/markdown": `/photo/${photo.slug}.md` } },
    title: photo.title,
    description,
    twitter: {
      images: [og],
      card: "summary_large_image",
      title: photo.title,
      description,
    },
    openGraph: {
      type: "article",
      images: [og],
      title: photo.title,
      description,
      url: photo.url,
    },
  });
};

export default function PhotoPage() {
  const { slug } = useRoute().params;
  const { data, error } = useAsyncData(getPhoto, () => ({
    slug: String(slug),
  }));
  if (error) throw error;
  useHead(data ? head(data.item) : {});
  if (!data) return null;
  const { item: photo, prev, next } = data;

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
            sizes={`${Math.round(widthShare)}vw content:${Math.round((CONTENT_WIDTH * widthShare) / 100)}px`}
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
