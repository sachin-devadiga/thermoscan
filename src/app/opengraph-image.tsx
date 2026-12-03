/* eslint-disable @next/next/no-img-element -- next/og requires plain image tags inside ImageResponse. */
import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

const logoData = readFileSync(
  path.join(process.cwd(), "public", "logo.jpeg")
).toString("base64");
const logoSrc = `data:image/jpeg;base64,${logoData}`;

export const alt =
  "ThermoScan — see the conditions behind the surface";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B1929",
          color: "#FFFFFF",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            background: "#F47B35",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 72,
            top: 96,
            width: 300,
            height: 300,
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 8,
            overflow: "hidden",
            display: "flex",
            background: "#000000",
          }}
        >
          <img
            src={logoSrc}
            alt=""
            width={300}
            height={300}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 10,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.25)",
              display: "flex",
              background: "#000000",
            }}
          >
            <img
              src={logoSrc}
              alt=""
              width={46}
              height={46}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div
            style={{
              fontSize: 21,
              letterSpacing: "0.16em",
              color: "rgba(255,255,255,0.78)",
            }}
          >
            THERMOSCAN
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              width: 64,
              height: 3,
              background: "#F47B35",
              marginBottom: 28,
            }}
          />
          <div
            style={{
              maxWidth: 760,
              fontSize: 68,
              lineHeight: 1.06,
              fontWeight: 700,
              letterSpacing: "-0.035em",
            }}
          >
            See the conditions behind the surface.
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 24,
              lineHeight: 1.4,
              color: "rgba(255,255,255,0.62)",
            }}
          >
            Non-contact thermal surveys for homes, apartments and commercial
            buildings.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 22,
            fontSize: 16,
            letterSpacing: "0.08em",
            color: "rgba(255,255,255,0.48)",
          }}
        >
          <div>THERMAL INSPECTION SERVICES</div>
          <div>CLEAR OBSERVATIONS · STATED LIMITATIONS</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
