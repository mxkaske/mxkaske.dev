import { Img } from "@hamur/image/react";

// When using Next.js, I'm getting unintented Layout Shifts.
export function Image({
  src,
  ...props // DISCUSS: if props need to be passed through
}: React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    // TODO: how to change height?
    <div className="relative h-64 w-full">
      {/* TODO: put a placeholder `src` in here! */}
      <Img
        src={src || ""}
        alt=""
        sizes="100vw"
        className={"absolute inset-0 m-0 h-full w-full object-cover"}
      />
    </div>
  );
}
