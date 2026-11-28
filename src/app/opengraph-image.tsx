import { ImageResponse } from "next/og";
import { TOTAL_TRACK_COUNT } from "@/lib/playlists";
import {
  WORDMARK_PATH,
  WORDMARK_RATIO,
  WORDMARK_VIEWBOX,
} from "@/lib/wordmark";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const WORDMARK_HEIGHT = 180;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(288deg, #8b79f2 -30%, #4d319a 55%, #3a2479 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 56,
            left: 64,
            fontSize: 22,
            letterSpacing: 4,
            color: "#f5b942",
            fontWeight: 700,
          }}
        >
          FLOOR 4 · MON–FRI
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 6,
            color: "#f5b942",
            marginBottom: 18,
          }}
        >
          {TOTAL_TRACK_COUNT} SONGS · NEVER CLOCKS OUT
        </div>
        <svg
          width={Math.round(WORDMARK_HEIGHT * WORDMARK_RATIO)}
          height={WORDMARK_HEIGHT}
          viewBox={WORDMARK_VIEWBOX}
        >
          <path d={WORDMARK_PATH} fill="#ffffff" />
        </svg>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 3,
            color: "#ded7f5",
            marginTop: 26,
          }}
        >
          NON-STOP SINCE THE LAST RE-ORG
        </div>
      </div>
    ),
    { ...size }
  );
}
