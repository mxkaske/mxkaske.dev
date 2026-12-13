import type { Route } from "./+types/index";
import { getBrews } from "#server";

export const load = (async () => ({
  sortedBrews: await getBrews(),
})) satisfies Route.Load;
