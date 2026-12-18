This is a [Hamur](https://github.com/productdevbook/hamur) app with React. The posts and photos in `content/` are built by [content-collections](https://www.content-collections.dev).

## Running

Hamur runs on [Bun](https://bun.sh) 1.4.5 or newer.

```bash
bun install
bun run dev    # http://localhost:3000
bun run build  # .output/, or .vercel/output/ on Vercel
bun run start  # serves the build
bun run tsc    # type check
```

With npm, `npm install` and `npm run <script>` work the same, as long as Bun is installed.

The sections are subdomains: [craft.localhost:3000](http://craft.localhost:3000), [brew.localhost:3000](http://brew.localhost:3000) and [gallery.localhost:3000](http://gallery.localhost:3000), or [localhost:3000/craft](http://localhost:3000/craft) and friends.

Environment variables, none needed to run it:

- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`: page views and the newsletter. Without them every page shows 0 views.
- `GOOGLE_API_KEY`: the Google Places autocomplete demo.
- `VERCEL_ENV`, `VERCEL_GIT_COMMIT_SHA`: set by Vercel. In production `/craft`, `/brew` and `/gallery` redirect to their subdomains, and the footer links the commit.

## Deploy on Vercel

`hamur build` picks its Vercel preset when `VERCEL` is set and writes `.vercel/output/`, which Vercel deploys as it is. Its build image has Bun 1.4.4, so the `bun` package in `devDependencies` brings the version Hamur needs, and `vercel.json` sets the framework and the commands whatever the project settings say. `bunx hamur deploy` builds and deploys from your machine.
