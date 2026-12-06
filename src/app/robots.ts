import type { MetadataRoute } from "next";

const productionHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || "mohammed-imraan-portfolio.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `https://${productionHost}/sitemap.xml`,
  };
}
