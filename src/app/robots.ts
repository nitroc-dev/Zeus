import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: [
      "https://nitroc.xyz/sitemap.xml",
      "https://nitroc.xyz/sitemap-pages.xml",
    ],
  };
}
