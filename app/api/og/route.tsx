import { ImageResponse } from "next/og";
import { COLORS } from "./colors";
import { fonts } from "./fonts";

export const runtime = "edge";

const TITLE = "mxkaske.dev";
const DESCRIPTION = "Never. Stop. Building.";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title");
  const description = searchParams.get("description");
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        fontSize: 36,
        lineHeight: 1.4,
        textTransform: "lowercase",
        backgroundColor: COLORS.background,
        color: COLORS.foreground,
      }}
    >
      <div style={{ display: "flex" }}>mxkaske</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 56 }}>{title ?? TITLE}</div>
        <div style={{ display: "flex", color: COLORS.muted }}>
          {`// ${description ?? DESCRIPTION}`}
        </div>
      </div>
    </div>,
    { width: 1200, height: 630, fonts: await fonts() },
  );
}
