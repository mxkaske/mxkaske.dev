import { useHead, useRoute } from "@hamur/adapter-react";
import views from "./views-number.script.ts?script";

// TODO: use dynamicIO to fetch the views number

/** views-number.script.ts counts the visit and fills in the number. */
export function ViewsNumber() {
  const { slug } = useRoute().params as { slug?: string };
  useHead({ script: [views] });

  return <span data-views={slug}>… views</span>;
}
