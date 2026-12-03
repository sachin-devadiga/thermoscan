import { NextResponse } from "next/server";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const ENQUIRY_STORE_DIR = process.env.ENQUIRY_STORE_DIR?.trim();

function getJsonlPath(): string | null {
  if (!ENQUIRY_STORE_DIR) return null;

  const projectRoot = process.cwd();
  const resolvedDir = path.resolve(projectRoot, ENQUIRY_STORE_DIR);

  // Security: must stay inside project directory
  const relativeDir = path.relative(projectRoot, resolvedDir);
  if (relativeDir.startsWith("..") || path.isAbsolute(relativeDir)) {
    return null;
  }

  return path.resolve(resolvedDir, "enquiries.jsonl");
}

export async function GET() {
  try {
    const jsonlPath = getJsonlPath();

    if (!jsonlPath || !existsSync(jsonlPath)) {
      return NextResponse.json({
        enquiries: [],
        storeConfigured: !!ENQUIRY_STORE_DIR,
        message: ENQUIRY_STORE_DIR
          ? "No enquiry data found. Submit an enquiry first."
          : "Enquiry store not configured. Set ENQUIRY_STORE_DIR in .env.local",
      });
    }

    const content = readFileSync(jsonlPath, "utf8");
    const lines = content.split("\n").filter((line) => line.trim().length > 0);

    const rawEnquiries = lines
      .map((line) => {
        try {
          return JSON.parse(line);
        } catch {
          return null;
        }
      })
      .filter(
        (item): item is Record<string, unknown> => item !== null && item !== undefined
      );

    // Transform to a cleaner format for the dashboard
    const transformed = rawEnquiries.map((record) => {
      const r = record as Record<string, unknown>;
      return {
        referenceId: String(r.referenceId || "N/A"),
        submittedAt: String(r.submittedAt || new Date().toISOString()),
        fullName: String(r.fullName || "N/A"),
        email: String(r.email || "N/A"),
        phoneNumber: String(r.phoneNumber || "N/A"),
        propertyType: String(r.propertyType || "N/A"),
        serviceId: String(r.serviceId || "N/A"),
        propertyLocation: String(r.propertyLocation || "N/A"),
        message:
          typeof r.message === "string"
            ? `${r.message.substring(0, 80)}${r.message.length > 80 ? "..." : ""}`
            : "",
        consent:
          r.consent && typeof r.consent === "object"
            ? {
                granted: (r.consent as Record<string, unknown>).granted === true,
                agreedAt: String((r.consent as Record<string, unknown>).agreedAt),
                notice: String((r.consent as Record<string, unknown>).notice),
              }
            : { granted: false, agreedAt: "", notice: "" },
        source:
          r.source && typeof r.source === "object"
            ? { page: String((r.source as Record<string, unknown>).page || "/"), userAgent: String((r.source as Record<string, unknown>).userAgent || "") }
            : { page: "/", userAgent: "" },
      };
    });

    return NextResponse.json({
      enquiries: transformed,
      storeConfigured: true,
      totalCount: transformed.length,
    });
  } catch (error) {
    console.error("[admin/enquiries] error:", error);
    return NextResponse.json(
      { error: "Failed to load enquiries. Please try again." },
      { status: 500 }
    );
  }
}