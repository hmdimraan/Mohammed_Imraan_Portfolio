import type { MetadataRoute } from "next";

const productionHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || "mohammed-imraan-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `https://${productionHost}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
