import { Outlet } from "@hamur/adapter-react";
import { Footer } from "../../../_components/footer";
import { Comment } from "../../../../components/content/comment";

// The table keeps its state in the URL, so this page hydrates whole.
export const meta = { hydrate: "full" };

/**
 * The table is the showcased work and keeps its sans; only the note above it
 * and the footer speak in the site's mono.
 */
export default function BaseLayout() {
  return (
    <main className="container mx-auto flex min-h-screen flex-col gap-8 px-4 py-8">
      <p className="font-mono text-sm lowercase leading-6">
        <Comment>Work in progress</Comment>
      </p>
      <div className="flex flex-1 flex-col">
        <Outlet />
      </div>
      <Footer className="font-mono text-sm leading-6" />
    </main>
  );
}
