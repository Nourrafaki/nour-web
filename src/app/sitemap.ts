import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { fr: baseUrl, ar: `${baseUrl}/ar` };
  return [
    { url: baseUrl, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${baseUrl}/ar`, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
    { url: `${baseUrl}/mentions-legales`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
