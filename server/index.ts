import { defineServer } from "hamur/server";
import { markdownTwin } from "./api/markdown";

export { markdown } from "./api/markdown";
export { og } from "./api/og/og.tsx";
export { ogGallery } from "./api/og/gallery.tsx";
export { unsubscribeLink } from "./api/unsubscribe";
export { getViews, postViews } from "./api/views";
export {
  getBrew,
  getBrews,
  getCraft,
  getCrafts,
  getPhoto,
  getPhotos,
} from "./content";
export { getGooglePlaceById, getGooglePlaces } from "./google-places";
export { llms } from "./llms-txt";
export { subscribe, unsubscribe } from "./newsletter";
export { sitemapXml } from "./sitemap";
export { submitEmail } from "./waitlist";

export default defineServer({
  middleware: [markdownTwin],
});
