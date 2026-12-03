import type { MetadataRoute } from "next";
import { businessConfig } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: businessConfig.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
