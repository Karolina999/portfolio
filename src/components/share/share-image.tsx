import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { shareImageSize } from "@/lib/site";

// The picture is drawn outside the browser, so it cannot read the CSS
// variables. These are the colours of the light theme from tokens.css.
const color = {
  bg: "#fbfafe",
  ink: "#1a1a1f",
  muted: "#55555f",
  accent: "#6a3fc0",
  tint: "#e9e4fb",
  blobA: "#ddd4ff",
  blobB: "#ffd5e5",
};

const asset = (name: string) =>
  readFile(join(process.cwd(), "src/assets/share", name));

type ShareImageProps = {
  /** Handwritten line above the title. */
  greeting: string;
  title: string;
  caption: string;
  tags: string[];
};

/** Picture shown next to a link to the site, for example on LinkedIn. */
export async function shareImage({
  greeting,
  title,
  caption,
  tags,
}: ShareImageProps) {
  const [bricolage, caveat, dmSans, portrait] = await Promise.all([
    asset("bricolage-grotesque-bold.ttf"),
    asset("caveat-bold.ttf"),
    asset("dm-sans-medium.ttf"),
    asset("portrait.jpg"),
  ]);

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        width: "100%",
        height: "100%",
        background: color.bg,
        color: color.ink,
        fontFamily: "DM Sans",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -190,
          left: -150,
          width: 520,
          height: 440,
          borderRadius: "46% 54% 58% 42%",
          background: color.blobB,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 60,
          right: -40,
          width: 560,
          height: 520,
          borderRadius: "54% 46% 44% 56%",
          background: color.blobA,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 95,
          right: 50,
          width: 440,
          height: 440,
          borderRadius: "50%",
          border: `2px solid ${color.ink}`,
        }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- drawn into a file, not a page */}
      <img
        alt=""
        src={`data:image/jpeg;base64,${portrait.toString("base64")}`}
        width={380}
        height={380}
        style={{
          position: "absolute",
          top: 125,
          right: 80,
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          width: 680,
          marginLeft: 70,
        }}
      >
        <div
          style={{
            fontFamily: "Caveat",
            fontSize: 60,
            lineHeight: 1,
            color: color.accent,
            transform: "rotate(-3deg)",
          }}
        >
          {greeting}
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: "Bricolage Grotesque",
            fontSize: 104,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 28, fontSize: 30, color: color.muted }}>
          {caption}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", marginTop: 26 }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                marginRight: 12,
                marginBottom: 12,
                padding: "8px 20px",
                border: `2px solid ${color.ink}`,
                borderRadius: 999,
                background: color.tint,
                fontSize: 24,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    </div>,
    {
      ...shareImageSize,
      fonts: [
        { name: "Bricolage Grotesque", data: bricolage, weight: 700 },
        { name: "Caveat", data: caveat, weight: 700 },
        { name: "DM Sans", data: dmSans, weight: 500 },
      ],
    },
  );
}
