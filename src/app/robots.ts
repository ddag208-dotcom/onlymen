import type { MetadataRoute } from "next";
import { STORE } from "@/lib/shop";

export default function robots(): MetadataRoute.Robots {
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: allow
      ? { userAgent: "*", allow: "/", disallow: ["/admin", "/hesabim", "/sepet", "/odeme", "/arama", "/favoriler"] }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${STORE.siteUrl}/sitemap.xml`,
  };
}
