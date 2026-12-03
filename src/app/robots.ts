import type { MetadataRoute } from "next";
import { businessConfig } from "@/data/business";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${businessConfig.siteUrl}/sitemap.xml`,
    host: businessConfig.siteUrl,
  };
}
