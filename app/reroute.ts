// A section's subdomain serves its folder: craft.mxkaske.dev/post/x is
// /craft/post/x. Locally the sections are craft.localhost and friends.
const SECTION_HOST = /^(craft|brew|gallery)\.(?:mxkaske\.dev|localhost)$/;

// Everything a section's subdomain serves from its own folder. What is left
// out is shared by every host: the API, static files, Hamur's own bundles and
// llms.txt.
const SECTION_SOURCE =
  /^\/(?!api|assets|_hamur|favicon\.ico|sitemap\.xml|robots\.txt|llms\.txt)/;

export function input(url: URL): string | undefined {
  const section = SECTION_HOST.exec(url.hostname)?.[1];
  if (!section || !SECTION_SOURCE.test(url.pathname)) return undefined;
  return url.pathname === "/" ? `/${section}` : `/${section}${url.pathname}`;
}

export function output(url: URL): string | undefined {
  const section = SECTION_HOST.exec(url.hostname)?.[1];
  if (!section || !`${url.pathname}/`.startsWith(`/${section}/`))
    return undefined;
  return (
    (url.pathname.slice(section.length + 1) || "/") + url.search + url.hash
  );
}
