import type { MetadataRoute } from "next";
import { siteUrl } from "./siteContent";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      images: ["cockpit", "shutter-priority", "el-zone-pier", "iso"]
        .map((name) => `${siteUrl}/product/framed/${name}.webp`),
    },
    {
      url: `${siteUrl}/docs`,
      images: ["recording", "audio-input", "shutter-priority", "ev-bias", "el-zone-pier", "lut-preview-road"]
        .map((name) => `${siteUrl}/product/framed/${name}.webp`),
    },
    { url: `${siteUrl}/faq` },
  ];
}
