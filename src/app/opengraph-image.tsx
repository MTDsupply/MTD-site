import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "The Garden City has a cup problem. Made to disappear.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The Open Graph image in the poster style (brief, section 9): the hero line on paper with the highlighter. */
export default async function Image() {
  const anton = await readFile(path.join(process.cwd(), "src/app/fonts/Anton-Regular.ttf"));
  const mark = await readFile(path.join(process.cwd(), "public/logo-wordmark-ink-640.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#F3EBDE", color: "#111111", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px", fontFamily: "Anton" }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 132, lineHeight: 1, textTransform: "uppercase", letterSpacing: "-0.01em" }}>
          <div>The Garden City</div>
          <div>has a cup</div>
          <div style={{ display: "flex", position: "relative" }}>
            <div style={{ position: "absolute", left: -6, bottom: 10, width: 560, height: 26, background: "#EEED4E" }} />
            <div style={{ position: "relative" }}>problem.</div>
          </div>
        </div>
        <img src={markSrc} alt="" width={320} height={Math.round(320 * 0.0987)} style={{ width: 320 }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Anton", data: anton, style: "normal", weight: 400 }] },
  );
}
