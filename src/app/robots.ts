import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/* ============================================================
   Robots.txt — generated at build time
   ============================================================ */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: "https://fluxxengine.com/sitemap.xml",
  };
}
