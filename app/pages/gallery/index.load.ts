import type { Route } from "./+types/index";
import { getPhotos } from "#server";

export const load = (async () => ({
  sortedPhotos: await getPhotos(),
})) satisfies Route.Load;
