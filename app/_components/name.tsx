import { Link, useHead } from "@hamur/adapter-react";
import name from "./name.script.ts?script";

/**
 * The site name. At rest it is the handle, plain and bold. On hover (or
 * keyboard focus) name.script.ts types out what the handle stands for and what
 * to call him: max[imilian] kaske.
 * "max" and "kaske" stay bold; the bracketed part is muted, the usual way of
 * writing what may be left out.
 */
export function Name() {
  useHead({ script: [name] });

  return (
    <Link
      to="/"
      // The label stays the handle; the typing is for the eye only.
      aria-label="mxkaske"
      // Pressed, it inverts like every other link; the padding is tap
      // target, so the block is clipped to the text.
      className="whitespace-pre py-2 font-bold active:reverse-video active:bg-clip-content"
      data-name
    >
      <span aria-hidden>
        m<span />x
        <span className="font-normal text-muted-foreground" />
        kaske
      </span>
    </Link>
  );
}
