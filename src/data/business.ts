export interface ContactLink {
  display: string;
  href: string;
}

export interface WhatsAppLink extends ContactLink {
  number: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

function readEnv(value: string | undefined): string {
  return value?.trim() ?? "";
}

function normalisePhoneNumber(value: string): string {
  const cleaned = value.replace(/[^\d+]/g, "");
  const hasLeadingPlus = cleaned.startsWith("+");

  return `${hasLeadingPlus ? "+" : ""}${cleaned.replace(/\+/g, "")}`;
}

function hasUsablePhoneNumber(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

function hasUsableEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function readHttpsUrl(
  value: string | undefined,
  fallback: string
): string | null {
  const candidate = readEnv(value) || fallback;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:") return null;
    parsed.search = "";
    parsed.hash = "";
    return parsed.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

function readSocialHandle(href: string): string {
  const segment = new URL(href).pathname.split("/").filter(Boolean).pop() ?? "";
  return segment.startsWith("@") ? segment : `@${segment}`;
}

function readSiteUrl(value: string | undefined): string {
  const candidate = readEnv(value);
  if (!candidate) return "https://example.com";

  const withProtocol = /^https?:\/\//i.test(candidate)
    ? candidate
    : `https://${candidate}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "https://example.com";
    }
    return parsed.origin;
  } catch {
    return "https://example.com";
  }
}

const DEFAULT_COMPANY_NAME = "ThermoScan";
const DEFAULT_SITE_NAME = "ThermoScan";
const DEFAULT_PHONE_NUMBER = "+918296630159";
const DEFAULT_PHONE_DISPLAY = "+91 82966 30159";
const DEFAULT_WHATSAPP_NUMBER = "918296630159";
const DEFAULT_CONTACT_EMAIL = "thermoscan999@gmail.com";
const DEFAULT_INSTAGRAM_URL = "https://www.instagram.com/thermoscan_official";
const DEFAULT_YOUTUBE_URL = "https://www.youtube.com/@thermoscan_official";

const companyName =
  readEnv(process.env.NEXT_PUBLIC_COMPANY_NAME) || DEFAULT_COMPANY_NAME;
const siteName =
  readEnv(process.env.NEXT_PUBLIC_SITE_NAME) || DEFAULT_SITE_NAME;
const siteUrl = readSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

const rawPhone =
  readEnv(process.env.NEXT_PUBLIC_PHONE_NUMBER) || DEFAULT_PHONE_NUMBER;
const rawPhoneDisplay =
  readEnv(process.env.NEXT_PUBLIC_PHONE_DISPLAY) || DEFAULT_PHONE_DISPLAY;
const normalisedPhone = normalisePhoneNumber(rawPhone);
const phone =
  hasUsablePhoneNumber(normalisedPhone) && rawPhone
    ? {
        display: rawPhoneDisplay || rawPhone,
        href: `tel:${normalisedPhone}`,
      }
    : null;

const whatsappNumber = (
  readEnv(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) || DEFAULT_WHATSAPP_NUMBER
).replace(/\D/g, "");
const whatsappMessage =
  readEnv(process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE) ||
  "Hello ThermoScan, I would like to ask about a thermal imaging inspection.";
const whatsapp =
  whatsappNumber.length >= 7 && whatsappNumber.length <= 15
    ? {
        number: whatsappNumber,
        display: `+${whatsappNumber}`,
        href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          whatsappMessage
        )}`,
      }
    : null;

const rawEmail =
  readEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || DEFAULT_CONTACT_EMAIL;
const email =
  rawEmail && hasUsableEmail(rawEmail)
    ? { display: rawEmail, href: `mailto:${rawEmail}` }
    : null;

const instagramUrl = readHttpsUrl(
  process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  DEFAULT_INSTAGRAM_URL
);
const youtubeUrl = readHttpsUrl(
  process.env.NEXT_PUBLIC_YOUTUBE_URL,
  DEFAULT_YOUTUBE_URL
);
const socialLinks: SocialLink[] = [];

if (instagramUrl) {
  socialLinks.push({
    label: "Instagram",
    handle: readSocialHandle(instagramUrl),
    href: instagramUrl,
  });
}

if (youtubeUrl) {
  socialLinks.push({
    label: "YouTube",
    handle: readSocialHandle(youtubeUrl),
    href: youtubeUrl,
  });
}

const rawAddress = readEnv(process.env.NEXT_PUBLIC_BUSINESS_ADDRESS);
const rawServiceArea = readEnv(process.env.NEXT_PUBLIC_SERVICE_AREA);
const rawHours = readEnv(process.env.NEXT_PUBLIC_WORKING_HOURS);

export const businessConfig = {
  companyName,
  siteName,
  siteUrl,
  descriptor: "Thermal inspection services",
  tagline: "See the conditions behind the surface.",
  description:
    "Non-contact thermal imaging surveys for homes, apartments and commercial buildings, with clear documentation and plainly stated limitations.",
  phone,
  whatsapp,
  email,
  socialLinks,
  address: rawAddress || null,
  serviceArea: rawServiceArea || null,
  workingHours: rawHours || null,
  whatsappMessage,
  contactPlaceholders: {
    phone: "[Add business phone number]",
    email: "[Add business email address]",
    address: "[Add business address]",
    serviceArea: "[Add service area]",
    workingHours: "[Add working hours]",
    whatsapp: "[Add WhatsApp number]",
  },
} as const;

export const hasDirectContactDetails = Boolean(
  businessConfig.phone ||
    businessConfig.whatsapp ||
    businessConfig.email ||
    businessConfig.address
);
