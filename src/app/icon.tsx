/* eslint-disable @next/next/no-img-element -- next/og requires plain image tags inside ImageResponse. */
import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

const logoData = readFileSync(
  path.join(process.cwd(), "public", "logo.jpeg")
).toString("base64");
const logoSrc = `data:image/jpeg;base64,${logoData}`;

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          display: "flex",
        }}
      >
        <img
          src={logoSrc}
          alt=""
          width={64}
          height={64}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
