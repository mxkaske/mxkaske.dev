import { createBuilder } from "@content-collections/core";
import { configureLogging } from "@content-collections/integrations";
import { defineModule } from "hamur/kit";

/**
 * Builds the collections of content-collections.ts into
 * .content-collections/generated before the app is built, and keeps them
 * up to date while `hamur dev` runs.
 */
export default defineModule({
  meta: { name: "content-collections" },
  async setup(_options, hamur) {
    const builder = await createBuilder(
      `${hamur.options.rootDir}/content-collections.ts`,
    );
    configureLogging(builder);
    await builder.build();

    if (hamur.options.dev) {
      const watcher = await builder.watch();
      hamur.hooks.hook("close", () => watcher.unsubscribe());
    }
  },
});
