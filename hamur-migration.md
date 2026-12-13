# Migration report: Next.js

`hamur migrate next` read 137 files: 246 uses, 17 same, 152 manual, 77 none. `--write` rewrites 180 of them.

| Source | Hamur | Status | Where | Rewrite | Note |
|---|---|---|---|---|---|
| `@` | a path relative to the file | manual | `app/_components/basic-layout.tsx:1,2` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `app/_components/footer.tsx:1,2,3,4` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `app/_components/header.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `app/_components/header.tsx:3,5` | done | Hamur has no `@` alias; the path is written relative to the file |
| `next/link` | `Link` (`@hamur/adapter-react`) | same | `app/_components/header.tsx:6` | done | – |
| `usePathname` | `useRoute` (`@hamur/adapter-react`) | manual | `app/_components/header.tsx:4` | no | `useRoute().path` |
| `"use client"` | – | none | `app/_components/name.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `next/link` | `Link` (`@hamur/adapter-react`) | same | `app/_components/name.tsx:3` | done | – |
| `"use server"` | `defineHandler` (`hamur/server`) | manual | `app/_components/newsletter/action.ts:1` | no | there is no directive; a handler is an export of `server/index.ts`, and a form posts to it with `Form action={fn}` |
| `"use client"` | – | none | `app/_components/newsletter/form.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `app/_components/newsletter/form.tsx:6,7,8,9` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `app/_components/newsletter/unsubscribe-dialog.tsx:1,10,15,16` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `app/api/markdown/[[...path]]/route.ts:1` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/**/route.*` | `defineHandler({ route, raw: true })` | manual | `app/api/markdown/[[...path]]/route.ts:1` | no | each exported method becomes a handler with that `method`, exported from `server/index.ts` |
| `app/**/route.*` | `defineHandler({ route, raw: true })` | manual | `app/api/og/gallery/route.tsx:1` | no | each exported method becomes a handler with that `method`, exported from `server/index.ts` |
| `@` | a path relative to the file | manual | `app/api/og/gallery/route.tsx:2` | done | Hamur has no `@` alias; the path is written relative to the file |
| `ImageResponse` | `@hamur/og-image` | manual | `app/api/og/gallery/route.tsx:3` | no | `bun add @hamur/og-image`; it renders the image from a component |
| `runtime` | – | none | `app/api/og/gallery/route.tsx:7` | no | remove it; the preset picks the runtime |
| `ImageResponse` | `@hamur/og-image` | manual | `app/api/og/route.tsx:1` | no | `bun add @hamur/og-image`; it renders the image from a component |
| `app/**/route.*` | `defineHandler({ route, raw: true })` | manual | `app/api/og/route.tsx:1` | no | each exported method becomes a handler with that `method`, exported from `server/index.ts` |
| `runtime` | – | none | `app/api/og/route.tsx:5` | no | remove it; the preset picks the runtime |
| `app/**/route.*` | `defineHandler({ route, raw: true })` | manual | `app/api/unsubscribe/route.ts:1` | no | each exported method becomes a handler with that `method`, exported from `server/index.ts` |
| `NextRequest` | `event.request` | manual | `app/api/unsubscribe/route.ts:2` | no | a plain `Request`, on the event |
| `app/**/route.*` | `defineHandler({ route, raw: true })` | manual | `app/api/views/route.tsx:1` | no | each exported method becomes a handler with that `method`, exported from `server/index.ts` |
| `NextRequest` | `event.request` | manual | `app/api/views/route.tsx:2` | no | a plain `Request`, on the event |
| `NextResponse` | `Response` | manual | `app/api/views/route.tsx:2` | no | a plain `Response`; a request step returns `rewrite(path)` or `redirect(to)` |
| `runtime` | – | none | `app/api/views/route.tsx:7` | no | remove it; the preset picks the runtime |
| `app/**/layout.*` | `app/pages/brew.tsx` | manual | `app/brew/layout.tsx:1` | no | a folder's layout is its parent page, which renders `Outlet`; the folder's own page is then its `index` |
| `@` | a path relative to the file | manual | `app/brew/page.tsx:1,3,9,10` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/**/page.*` | `app/pages/brew/index.tsx` | same | `app/brew/page.tsx:1` | done | – |
| `next` | – | none | `app/pages/brew/index.tsx:2` | no | Next's types; type a `load` with `Load` of `hamur/app` |
| `metadata` | `head` (`x.load.ts`) | manual | `app/pages/brew/index.tsx:15` | no | a `head` beside `load` returns the page's head; Open Graph and Twitter tags go under `seo` |
| `"use client"` | – | none | `app/brew/post/[slug]/content.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `app/brew/post/[slug]/content.tsx:4,5` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `app/brew/post/[slug]/page.tsx:1,4,6,7,12` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/**/page.*` | `app/pages/brew/post/[slug].tsx` | same | `app/brew/post/[slug]/page.tsx:1` | done | – |
| `notFound` | `notFound` (`hamur/app`) | same | `app/brew/post/[slug]/page.tsx:2` | done | – |
| `next` | – | none | `app/pages/brew/post/[slug].tsx:4` | no | Next's types; type a `load` with `Load` of `hamur/app` |
| `generateMetadata` | `head` (`x.load.ts`) | manual | `app/pages/brew/post/[slug].tsx:14` | no | a `head` beside `load` returns the page's head; Open Graph and Twitter tags go under `seo` |
| `generateStaticParams` | `entries` (`x.load.ts`) | manual | `app/pages/brew/post/[slug].tsx:43` | no | it returns the params of each path |
| `async default` | `load` (`x.load.ts`) | manual | `app/pages/brew/post/[slug].tsx:51` | no | an async Server Component reads its data in a `load`, and renders what `useData()` returns |
| `@` | a path relative to the file | manual | `app/craft/demo/data-table/layout.tsx:1,2` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/**/layout.*` | `app/pages/craft/demo/data-table.tsx` | manual | `app/craft/demo/data-table/layout.tsx:1` | no | a folder's layout is its parent page, which renders `Outlet`; the folder's own page is then its `index` |
| `@` | a path relative to the file | manual | `app/craft/demo/data-table/page.tsx:1,2,6,7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/**/page.*` | `app/pages/craft/demo/data-table/index.tsx` | same | `app/craft/demo/data-table/page.tsx:1` | done | – |
| `async default` | `load` (`x.load.ts`) | manual | `app/pages/craft/demo/data-table/index.tsx:9` | no | an async Server Component reads its data in a `load`, and renders what `useData()` returns |
| `@` | a path relative to the file | manual | `app/craft/page.tsx:1,2,8,9` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/**/page.*` | `app/pages/craft/index.tsx` | same | `app/craft/page.tsx:1` | done | – |
| `next` | – | none | `app/pages/craft/index.tsx:10` | no | Next's types; type a `load` with `Load` of `hamur/app` |
| `metadata` | `head` (`x.load.ts`) | manual | `app/pages/craft/index.tsx:16` | no | a `head` beside `load` returns the page's head; Open Graph and Twitter tags go under `seo` |
| `"use client"` | – | none | `app/craft/post/[slug]/content.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `app/craft/post/[slug]/content.tsx:4,5` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `app/craft/post/[slug]/layout.tsx:1,2` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/**/layout.*` | `app/pages/craft/post/[slug].tsx` | manual | `app/craft/post/[slug]/layout.tsx:1` | no | a folder's layout is its parent page, which renders `Outlet`; the folder's own page is then its `index` |
| `next` | – | none | `app/craft/post/[slug]/layout.tsx:3` | no | Next's types; type a `load` with `Load` of `hamur/app` |
| `generateMetadata` | `head` (`x.load.ts`) | manual | `app/craft/post/[slug]/layout.tsx:5` | no | a `head` beside `load` returns the page's head; Open Graph and Twitter tags go under `seo` |
| `generateStaticParams` | `entries` (`x.load.ts`) | manual | `app/craft/post/[slug]/layout.tsx:34` | no | it returns the params of each path |
| `@` | a path relative to the file | manual | `app/craft/post/[slug]/page.tsx:1,4,5,6,11,12` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/**/page.*` | `app/pages/craft/post/[slug]/index.tsx` | same | `app/craft/post/[slug]/page.tsx:1` | done | – |
| `notFound` | `notFound` (`hamur/app`) | same | `app/craft/post/[slug]/page.tsx:2` | done | – |
| `async default` | `load` (`x.load.ts`) | manual | `app/pages/craft/post/[slug]/index.tsx:18` | no | an async Server Component reads its data in a `load`, and renders what `useData()` returns |
| `@` | a path relative to the file | manual | `app/gallery/page.tsx:1,2,3,4` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/**/page.*` | `app/pages/gallery/index.tsx` | same | `app/gallery/page.tsx:1` | done | – |
| `next` | – | none | `app/pages/gallery/index.tsx:5` | no | Next's types; type a `load` with `Load` of `hamur/app` |
| `next/link` | `Link` (`@hamur/adapter-react`) | same | `app/gallery/page.tsx:6` | done | – |
| `metadata` | `head` (`x.load.ts`) | manual | `app/pages/gallery/index.tsx:13` | no | a `head` beside `load` returns the page's head; Open Graph and Twitter tags go under `seo` |
| `"use client"` | – | none | `app/gallery/photo/[slug]/content.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `app/gallery/photo/[slug]/content.tsx:3,4` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `app/gallery/photo/[slug]/page.tsx:1,2,3,8,9,10,11,12` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/**/page.*` | `app/pages/gallery/photo/[slug].tsx` | same | `app/gallery/photo/[slug]/page.tsx:1` | done | – |
| `next` | – | none | `app/pages/gallery/photo/[slug].tsx:13` | no | Next's types; type a `load` with `Load` of `hamur/app` |
| `notFound` | `notFound` (`hamur/app`) | same | `app/gallery/photo/[slug]/page.tsx:14` | done | – |
| `generateMetadata` | `head` (`x.load.ts`) | manual | `app/pages/gallery/photo/[slug].tsx:17` | no | a `head` beside `load` returns the page's head; Open Graph and Twitter tags go under `seo` |
| `generateStaticParams` | `entries` (`x.load.ts`) | manual | `app/pages/gallery/photo/[slug].tsx:49` | no | it returns the params of each path |
| `async default` | `load` (`x.load.ts`) | manual | `app/pages/gallery/photo/[slug].tsx:71` | no | an async Server Component reads its data in a `load`, and renders what `useData()` returns |
| `@` | a path relative to the file | manual | `app/layout.tsx:1,2,3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/layout.*` | `app/layouts/default.tsx` | manual | `app/layout.tsx:1` | no | Hamur writes `<html>` and `<body>`; the layout renders what was inside `<body>` |
| `next` | – | none | `app/layout.tsx:4` | no | Next's types; type a `load` with `Load` of `hamur/app` |
| `metadata` | `head` (`x.load.ts`) | manual | `app/layout.tsx:6` | no | a `head` beside `load` returns the page's head; Open Graph and Twitter tags go under `seo` |
| `@` | a path relative to the file | manual | `app/llms.txt/route.ts:1` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/**/route.*` | `defineHandler({ route, raw: true })` | manual | `app/llms.txt/route.ts:1` | no | each exported method becomes a handler with that `method`, exported from `server/index.ts` |
| `dynamic` | – | none | `app/llms.txt/route.ts:4` | no | remove it; a page renders on each request unless a route rule prerenders it |
| `@` | a path relative to the file | manual | `app/not-found.tsx:1,2,3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/not-found.*` | `app/pages/_not-found.tsx` | same | `app/not-found.tsx:1` | done | – |
| `app/page.*` | `app/pages/index.tsx` | same | `app/page.tsx:1` | done | – |
| `next` | – | none | `app/pages/index.tsx:1` | no | Next's types; type a `load` with `Load` of `hamur/app` |
| `@` | a path relative to the file | manual | `app/page.tsx:2,8,9,10,11,12` | done | Hamur has no `@` alias; the path is written relative to the file |
| `metadata` | `head` (`x.load.ts`) | manual | `app/pages/index.tsx:16` | no | a `head` beside `load` returns the page's head; Open Graph and Twitter tags go under `seo` |
| `app/robots.*` | `@hamur/seo` | manual | `app/robots.ts:1` | no | `bun add @hamur/seo`; its options go under `seo` |
| `next` | – | none | `app/robots.ts:1` | no | Next's types; type a `load` with `Load` of `hamur/app` |
| `@` | a path relative to the file | manual | `app/sitemap.ts:1` | done | Hamur has no `@` alias; the path is written relative to the file |
| `app/sitemap.*` | `@hamur/seo` | manual | `app/sitemap.ts:1` | no | `bun add @hamur/seo`; its options go under `seo` |
| `next` | – | none | `app/sitemap.ts:6` | no | Next's types; type a `load` with `Load` of `hamur/app` |
| `@` | a path relative to the file | manual | `components/content/button.tsx:5` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/content/comment.tsx:1` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/content/entry.tsx:1,2` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/content/inline-list.tsx:1` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/content/input.tsx:3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/content/page-header.tsx:1` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/content/pagination-footer.tsx:1,2` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/content/pagination-keys.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `useRouter` | `useRouter` (`@hamur/adapter-react`) | manual | `components/content/pagination-keys.tsx:3` | done | `push` and `replace` take a path; `refresh()` re-reads the page's data |
| `@` | a path relative to the file | manual | `components/content/rule.tsx:1` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/content/views-number.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `useParams` | `useRoute` (`@hamur/adapter-react`) | manual | `components/content/views-number.tsx:1` | no | `useRoute().params` |
| `"use client"` | – | none | `components/craft/activity-calendar/activity-calendar.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/activity-calendar/activity-calendar.tsx:3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/activity-calendar/container.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/activity-calendar/container.tsx:11,12,13,14,19,26,35,37` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/fancy-area/fancy-area.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-area/mention.tsx:3,4` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/fancy-area/preview.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `"use client"` | – | none | `components/craft/fancy-area/write.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-area/write.tsx:4,5,12` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/fancy-box.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-box.tsx:6,7,13,24,25,26,34,42,48,49` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/fancy-data-table/columns.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/columns.tsx:3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/fancy-data-table/constants.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/constants.tsx:3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table-column-header.tsx:4,5,11` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/fancy-data-table/data-table-filter-checkbox.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table-filter-checkbox.tsx:3,8,10,11,12` | done | Hamur has no `@` alias; the path is written relative to the file |
| `useRouter` | `useRouter` (`@hamur/adapter-react`) | manual | `components/craft/fancy-data-table/data-table-filter-checkbox.tsx:5` | done | `push` and `replace` take a path; `refresh()` re-reads the page's data |
| `"use client"` | – | none | `components/craft/fancy-data-table/data-table-filter-command/index.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table-filter-command/index.tsx:5,16,18,23,25,34` | done | Hamur has no `@` alias; the path is written relative to the file |
| `useRouter` | `useRouter` (`@hamur/adapter-react`) | manual | `components/craft/fancy-data-table/data-table-filter-command/index.tsx:24` | done | `push` and `replace` take a path; `refresh()` re-reads the page's data |
| `"use client"` | – | none | `components/craft/fancy-data-table/data-table-filter-controls.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table-filter-controls.tsx:5,15,17` | done | Hamur has no `@` alias; the path is written relative to the file |
| `useRouter` | `useRouter` (`@hamur/adapter-react`) | manual | `components/craft/fancy-data-table/data-table-filter-controls.tsx:16` | done | `push` and `replace` take a path; `refresh()` re-reads the page's data |
| `"use client"` | – | none | `components/craft/fancy-data-table/data-table-filter-input.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table-filter-input.tsx:3,8,9` | done | Hamur has no `@` alias; the path is written relative to the file |
| `useRouter` | `useRouter` (`@hamur/adapter-react`) | manual | `components/craft/fancy-data-table/data-table-filter-input.tsx:5` | done | `push` and `replace` take a path; `refresh()` re-reads the page's data |
| `"use client"` | – | none | `components/craft/fancy-data-table/data-table-filter-reset-button.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table-filter-reset-button.tsx:3,7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `useRouter` | `useRouter` (`@hamur/adapter-react`) | manual | `components/craft/fancy-data-table/data-table-filter-reset-button.tsx:5` | done | `push` and `replace` take a path; `refresh()` re-reads the page's data |
| `"use client"` | – | none | `components/craft/fancy-data-table/data-table-filter-slider.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table-filter-slider.tsx:3,8,9,10` | done | Hamur has no `@` alias; the path is written relative to the file |
| `useRouter` | `useRouter` (`@hamur/adapter-react`) | manual | `components/craft/fancy-data-table/data-table-filter-slider.tsx:5` | done | `push` and `replace` take a path; `refresh()` re-reads the page's data |
| `"use client"` | – | none | `components/craft/fancy-data-table/data-table-filter-timerange.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table-filter-timerange.tsx:3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `useRouter` | `useRouter` (`@hamur/adapter-react`) | manual | `components/craft/fancy-data-table/data-table-filter-timerange.tsx:5` | done | `push` and `replace` take a path; `refresh()` re-reads the page's data |
| `"use client"` | – | none | `components/craft/fancy-data-table/data-table-pagination.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `useRouter` | `useRouter` (`@hamur/adapter-react`) | manual | `components/craft/fancy-data-table/data-table-pagination.tsx:10` | done | `push` and `replace` take a path; `refresh()` re-reads the page's data |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table-pagination.tsx:12,19,21` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/fancy-data-table/data-table-toolbar.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table-toolbar.tsx:3,4,13,16` | done | Hamur has no `@` alias; the path is written relative to the file |
| `useRouter` | `useRouter` (`@hamur/adapter-react`) | manual | `components/craft/fancy-data-table/data-table-toolbar.tsx:14` | done | `push` and `replace` take a path; `refresh()` re-reads the page's data |
| `"use client"` | – | none | `components/craft/fancy-data-table/data-table-view-options.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table-view-options.tsx:6,7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/fancy-data-table/data-table.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/data-table.tsx:23,37,38` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/fancy-data-table/date-picker-with-range.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-data-table/date-picker-with-range.tsx:8,9,10,11,16,17,18,19,20` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/fancy-multi-select.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/fancy-multi-select.tsx:6,7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/feedback-popover.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/feedback-popover.tsx:3,8,15,16,22` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use server"` | `defineHandler` (`hamur/server`) | manual | `components/craft/google-places-autocomplete/actions.ts:1` | no | there is no directive; a handler is an export of `server/index.ts`, and a form posts to it with `Form action={fn}` |
| `"use client"` | – | none | `components/craft/google-places-autocomplete/address-combobox.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/google-places-autocomplete/address-combobox.tsx:4,8,9` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use server"` | `defineHandler` (`hamur/server`) | manual | `components/craft/server-action-experimental-hook/actions.ts:1` | no | there is no directive; a handler is an export of `server/index.ts`, and a form posts to it with `Form action={fn}` |
| `redirect` | `redirect` (`hamur/app`) | manual | `components/craft/server-action-experimental-hook/actions.ts:2` | no | a call of `redirect` has a target that is not a literal app path; Hamur's takes an app path, and another origin needs `{ external: true }` |
| `"use client"` | – | none | `components/craft/server-action-experimental-hook/form.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/server-action-experimental-hook/form.tsx:4,5` | done | Hamur has no `@` alias; the path is written relative to the file |
| `usePathname` | `useRoute` (`@hamur/adapter-react`) | manual | `components/craft/server-action-experimental-hook/form.tsx:4` | no | `useRoute().path` |
| `useRouter` | `useRouter` (`@hamur/adapter-react`) | manual | `components/craft/server-action-experimental-hook/form.tsx:6` | done | `push` and `replace` take a path; `refresh()` re-reads the page's data |
| `useSearchParams` | `useRoute` (`@hamur/adapter-react`) | manual | `components/craft/server-action-experimental-hook/form.tsx:4` | no | `useRoute().query`, an object |
| `"use client"` | – | none | `components/craft/server-action-experimental-hook/submit-button.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/server-action-experimental-hook/submit-button.tsx:3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `useFormStatus` | `useFormStatus` (`@hamur/adapter-react`) | manual | `components/craft/server-action-experimental-hook/submit-button.tsx:4` | done | it reads the `Form` it is in; `action` is a string |
| `"use client"` | – | none | `components/craft/wheel-picker/container.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/wheel-picker/container.tsx:3,8,9,10` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/craft/wheel-picker/wheel-picker.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/craft/wheel-picker/wheel-picker.tsx:4` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/gallery/photo-image.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/gallery/photo-image.tsx:3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `next/image` | `Img` (`@hamur/image/react`) | manual | `components/gallery/photo-image.tsx:2` | no | with `@hamur/image` in `modules`; `alt` is required |
| `@` | a path relative to the file | manual | `components/mdx/craft-wrapper.tsx:1` | done | Hamur has no `@` alias; the path is written relative to the file |
| `next/image` | `Img` (`@hamur/image/react`) | manual | `components/mdx/image.tsx:1` | no | with `@hamur/image` in `modules`; `alt` is required |
| `next/link` | `Link` (`@hamur/adapter-react`) | same | `components/mdx/link.tsx:1` | done | – |
| `next/link` | `Link` (`@hamur/adapter-react`) | same | `components/mdx/link.tsx:1` | no | – |
| `@` | a path relative to the file | manual | `components/mdx/link.tsx:4` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/theme/theme-provider.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `ThemeProvider` | – | none | `components/theme/theme-provider.tsx:2` | no | not in the migration table |
| `ThemeProviderProps` | – | none | `components/theme/theme-provider.tsx:2` | no | not in the migration table |
| `"use client"` | – | none | `components/theme/toggle-mode.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `useTheme` | – | none | `components/theme/toggle-mode.tsx:2` | no | not in the migration table |
| `@` | a path relative to the file | manual | `components/theme/toggle-mode.tsx:5` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/accordion.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/accordion.tsx:7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/alert-dialog.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/alert-dialog.tsx:6,7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/ui/alert.tsx:4` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/avatar.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/avatar.tsx:6` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/ui/badge.tsx:4` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/ui/button.tsx:5` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/calendar.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/calendar.tsx:7,8` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/checkbox.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/checkbox.tsx:7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/command.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/command.tsx:8,9` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/dialog.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/dialog.tsx:7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/dropdown-menu.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/dropdown-menu.tsx:7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/form.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/form.tsx:15,16` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/hover-card.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/hover-card.tsx:6` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/ui/input-with-addons.tsx:3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/ui/input.tsx:3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/ui/kbd.tsx:5` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/label.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/label.tsx:7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/popover.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/popover.tsx:6` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/select.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/select.tsx:7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/separator.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/separator.tsx:6` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/ui/skeleton.tsx:1` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/slider.tsx:3` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/slider.tsx:8` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/sonner.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `useTheme` | – | none | `components/ui/sonner.tsx:1` | no | not in the migration table |
| `@` | a path relative to the file | manual | `components/ui/table.tsx:3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/tabs.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/tabs.tsx:6` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/ui/textarea.tsx:3` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/ui/toast.tsx:6` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/toaster.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/toaster.tsx:3,11` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `components/ui/tooltip.tsx:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `@` | a path relative to the file | manual | `components/ui/tooltip.tsx:6` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `components/ui/use-toast.ts:4` | done | Hamur has no `@` alias; the path is written relative to the file |
| `"use client"` | – | none | `hooks/use-local-storage.ts:1` | done | remove it; every component renders on the server and hydrates in the browser |
| `useSearchParams` | `useRoute` (`@hamur/adapter-react`) | manual | `hooks/use-update-search-params.ts:1` | no | `useRoute().query`, an object |
| `@` | a path relative to the file | manual | `lib/markdown.ts:1,6,7` | done | Hamur has no `@` alias; the path is written relative to the file |
| `@` | a path relative to the file | manual | `lib/mdx.ts:3,4,5,6,7,8,9,10,11,12` | done | Hamur has no `@` alias; the path is written relative to the file |
| `next.config.*` | `hamur.config.ts` | manual | `next.config.js:1` | no | with `defineConfig` of `hamur` and `framework: "react"`; each key has a row of its own |
| `export default` | `defineConfig` (`hamur`) | manual | `next.config.js:121` | no | the config is not an object literal |
| `next` | `hamur`, `@hamur/adapter-react` | manual | `package.json:51` | no | `bun remove next`, then `bun add hamur @hamur/adapter-react` |
| `next-themes` | – | none | `package.json:52` | no | not in the migration table |
