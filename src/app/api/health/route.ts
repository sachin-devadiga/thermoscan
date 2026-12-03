import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  const hasWebhook = Boolean(process.env.ENQUIRY_WEBHOOK_URL?.trim());
  const hasLocalStore = Boolean(process.env.ENQUIRY_STORE_DIR?.trim());

  return NextResponse.json(
    {
      status: "ok",
      enquiryDeliveryConfigured: hasWebhook || hasLocalStore,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
