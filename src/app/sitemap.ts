import type { MetadataRoute } from "next";
import { getCategories, getProducts } from "@/lib/data";
import { STORE } from "@/lib/shop";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = STORE.siteUrl;
  const cats = await getCategories();
  const products = await getProducts();
  const now = new Date("2026-11-28"); // 4. aşamada ürünlerin updated_at alanından gelecek
  return [
    { url: base, lastModified: now, changeFrequency: "daily", priority: 1 },
    ...["koleksiyon", "yeni-gelenler", "cok-satanlar", "indirim"].map((p) => ({ url: `${base}/${p}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.8 })),
    ...cats.map((c) => ({ url: `${base}/kategori/${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...products.map((p) => ({ url: `${base}/urun/${p.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
