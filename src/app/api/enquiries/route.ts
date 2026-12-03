import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { inspectionEnquirySchema } from "@/lib/validations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_BODY_BYTES = 20_000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface RateLimitGlobal {
  __thermoscanEnquiryRateLimit?: Map<string, RateLimitEntry>;
}

class BodyTooLargeError extends Error {}

function getRateLimitStore(): Map<string, RateLimitEntry> {
  const globalStore = globalThis as typeof globalThis & RateLimitGlobal;
  if (!globalStore.__thermoscanEnquiryRateLimit) {
    globalStore.__thermoscanEnquiryRateLimit = new Map();
  }
  return globalStore.__thermoscanEnquiryRateLimit;
}

function getClientIdentifier(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function applyRateLimit(identifier: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const store = getRateLimitStore();
  const now = Date.now();

  if (store.size > 2_000) {
    store.forEach((entry, key) => {
      if (entry.resetAt <= now) store.delete(key);
    });
  }

  const existing = store.get(identifier);
  if (!existing || existing.resetAt <= now) {
    store.set(identifier, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return {
      allowed: true,
      retryAfterSeconds: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000),
    };
  }

  existing.count += 1;
  return {
    allowed: existing.count <= RATE_LIMIT_MAX,
    retryAfterSeconds: Math.max(
      1,
      Math.ceil((existing.resetAt - now) / 1000)
    ),
  };
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function buildReferenceId(): string {
  return `ENQ-${randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()}`;
}

async function readJsonBodyWithLimit(request: NextRequest): Promise<unknown> {
  if (!request.body) {
    throw new SyntaxError("The request body is empty.");
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      totalBytes += value.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new BodyTooLargeError();
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return JSON.parse(new TextDecoder().decode(body));
}

async function deliverToWebhook(
  webhookUrl: string,
  payload: Record<string, unknown>
): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  const token = process.env.ENQUIRY_WEBHOOK_TOKEN?.trim();

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      cache: "no-store",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Webhook responded with HTTP ${response.status}.`);
    }
  } finally {
    clearTimeout(timeout);
  }
}

async function deliverToLocalStore(
  storeDirectory: string,
  payload: Record<string, unknown>
): Promise<void> {
  const projectRoot = process.cwd();
  const resolvedDirectory = path.resolve(
    /* turbopackIgnore: true */ projectRoot,
    storeDirectory
  );
  const relativeDirectory = path.relative(projectRoot, resolvedDirectory);

  if (
    relativeDirectory.startsWith("..") ||
    path.isAbsolute(relativeDirectory)
  ) {
    throw new Error("ENQUIRY_STORE_DIR must stay inside the project directory.");
  }

  await mkdir(resolvedDirectory, { recursive: true });
  await appendFile(
    path.join(resolvedDirectory, "enquiries.jsonl"),
    `${JSON.stringify(payload)}\n`,
    { encoding: "utf8", mode: 0o600 }
  );
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse(
      { error: "The submitted request is too large.", code: "PAYLOAD_TOO_LARGE" },
      413
    );
  }

  const identifier = getClientIdentifier(request);
  const rateLimit = applyRateLimit(identifier);
  if (!rateLimit.allowed) {
    return jsonResponse(
      {
        error:
          "Too many enquiries have been submitted from this connection. Please wait and try again.",
        code: "RATE_LIMITED",
      },
      429,
      { "Retry-After": String(rateLimit.retryAfterSeconds) }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await readJsonBodyWithLimit(request);
  } catch (error) {
    if (error instanceof BodyTooLargeError) {
      return jsonResponse(
        {
          error: "The submitted request is too large.",
          code: "PAYLOAD_TOO_LARGE",
        },
        413
      );
    }

    return jsonResponse(
      {
        error: "The enquiry could not be read. Please try again.",
        code: "INVALID_JSON",
      },
      400
    );
  }

  if (
    rawBody &&
    typeof rawBody === "object" &&
    "website" in rawBody &&
    typeof rawBody.website === "string" &&
    rawBody.website.trim().length > 0
  ) {
    return jsonResponse(
      { error: "Submission rejected.", code: "SPAM_REJECTED" },
      400
    );
  }

  const parsed = inspectionEnquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse(
      {
        error: "Please check the highlighted fields and try again.",
        code: "VALIDATION_FAILED",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      422
    );
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  const storeDirectory = process.env.ENQUIRY_STORE_DIR?.trim();

  if (!webhookUrl && !storeDirectory) {
    return jsonResponse(
      {
        error:
          "Online enquiry delivery has not been configured for this site yet. Please use the contact details shown on the page.",
        code: "DELIVERY_NOT_CONFIGURED",
      },
      503
    );
  }

  const data = parsed.data;
  const referenceId = buildReferenceId();
  const submittedAt = new Date().toISOString();

  const enquiryRecord = {
    referenceId,
    submittedAt,
    fullName: data.fullName,
    email: data.email,
    phoneNumber: data.phoneNumber,
    propertyType: data.propertyType,
    serviceId: data.serviceId,
    propertyLocation: data.propertyLocation,
    message: data.message,
    consent: {
      granted: true,
      agreedAt: submittedAt,
      notice: "/privacy",
    },
    source: {
      page: "/",
      userAgent: (request.headers.get("user-agent") || "unknown").slice(0, 500),
    },
  };

  try {
    if (webhookUrl) {
      await deliverToWebhook(webhookUrl, enquiryRecord);
    } else if (storeDirectory) {
      await deliverToLocalStore(storeDirectory, enquiryRecord);
    }
  } catch (error) {
    console.error(
      "[enquiries] Delivery failed:",
      error instanceof Error ? error.message : "Unknown delivery error"
    );
    return jsonResponse(
      {
        error:
          "Your enquiry could not be delivered. Please try again later or use another contact method shown on the page.",
        code: "DELIVERY_FAILED",
      },
      502
    );
  }

  return jsonResponse(
    {
      success: true,
      referenceId,
      message:
        "Your enquiry has been delivered. Please keep the reference number for your records.",
    },
    200
  );
}
