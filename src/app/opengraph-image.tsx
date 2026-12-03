import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Mohammed Imraan H — Full-Stack & AI Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const portfolioUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  "mohammed-imraan-portfolio.vercel.app";

export default async function OpenGraphImage() {
  const portraitBuffer = await readFile(
    join(process.cwd(), "public/images/profile-cinematic.png"),
  );
  const portraitDataUri = `data:image/png;base64,${portraitBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#060506",
          backgroundImage:
            "radial-gradient(circle at 78% 52%, rgba(168, 34, 26, 0.36) 0%, rgba(249, 115, 22, 0.16) 36%, transparent 68%), radial-gradient(circle at 14% 88%, rgba(249, 115, 22, 0.14) 0%, transparent 52%)",
          color: "#F4EDE4",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top crimson-to-ember hairline accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            backgroundImage:
              "linear-gradient(90deg, #C8382B 0%, #F97316 55%, rgba(249, 115, 22, 0) 100%)",
            display: "flex",
          }}
        />

        {/* Subtle outer editorial frame */}
        <div
          style={{
            position: "absolute",
            top: 22,
            left: 22,
            right: 22,
            bottom: 22,
            border: "1px solid rgba(255, 160, 96, 0.16)",
            borderRadius: 20,
            display: "flex",
          }}
        />

        {/* Left editorial typography column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 730,
            height: "100%",
            padding: "64px 20px 64px 72px",
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderLeft: "4px solid #C8382B",
              paddingLeft: 16,
            }}
          >
            <span
              style={{
                fontSize: 18,
                letterSpacing: 4,
                color: "#FF8C52",
                marginRight: 14,
              }}
            >
              01
            </span>
            <span
              style={{
                fontSize: 18,
                letterSpacing: 5,
                color: "#D8B183",
                textTransform: "uppercase",
              }}
            >
              DEVELOPER PORTFOLIO
            </span>
          </div>

          {/* Main identity */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                fontSize: 54,
                lineHeight: 1.08,
                letterSpacing: -0.5,
                color: "#F4EDE4",
              }}
            >
              Mohammed Imraan H
            </div>

            <div
              style={{
                fontSize: 32,
                lineHeight: 1.25,
                color: "#FFB488",
                marginTop: 18,
              }}
            >
              Full-Stack &amp; AI Developer
            </div>

            <div
              style={{
                fontSize: 22,
                color: "#A89A90",
                marginTop: 14,
              }}
            >
              IIIT Tiruchirappalli
            </div>
          </div>

          {/* Portfolio URL badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid rgba(255, 150, 80, 0.28)",
                backgroundColor: "#140F0D",
                borderRadius: 12,
                padding: "12px 22px",
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 9999,
                  backgroundColor: "#F97316",
                  marginRight: 14,
                  display: "flex",
                }}
              />
              <span
                style={{
                  fontSize: 20,
                  color: "#F4EDE4",
                }}
              >
                {portfolioUrl}
              </span>
            </div>
          </div>
        </div>

        {/* Right integrated portrait preserving original 784:1024 proportions */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            width: 470,
            height: "100%",
            paddingRight: 28,
            paddingTop: 42,
            position: "relative",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitDataUri}
            alt={alt}
            width={420}
            height={548}
            style={{
              width: 420,
              height: 548,
              objectFit: "contain",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
