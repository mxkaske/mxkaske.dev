import type { Route } from "./+types/index";
import { getCrafts } from "#server";

export const load = (async () => ({
  sortedCrafts: await getCrafts(),
})) satisfies Route.Load;
