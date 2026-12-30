import type { MetadataRoute } from "next";
import { siteUrl } from "./siteContent";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/docs` },
    { url: `${siteUrl}/faq` },
  ];
}
