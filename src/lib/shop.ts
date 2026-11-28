import { CATEGORIES, PRODUCTS, type Product, type Size } from "./catalog";

/** Mağaza ayarları — 5. aşamada yönetim panelinden düzenlenebilir olacak. */
export const STORE = {
  name: "ONLY MEN",
  tagline: "Premium Erkek Giyim",
  city: "İstanbul",
  freeShipping: true, // tüm siparişlerde ücretsiz kargo
  installments: 3, // "peşin fiyatına 3 taksit" — gerçek taksit ödeme sağlayıcısı entegrasyonunda aktif olur
  // Öncelik: elle girilen adres → Vercel'in otomatik üretim adresi → yerel geliştirme
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
};

const fmt0 = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 });
const fmt2 = new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" });

export const money = (n: number) => fmt0.format(n);
export const money2 = (n: number) => fmt2.format(n);

export const finalPrice = (p: Product) => p.salePrice ?? p.price;
export const discountPct = (p: Product) => (p.salePrice ? Math.round((1 - p.salePrice / p.price) * 100) : 0);
export const totalStock = (p: Product) => Object.values(p.stock).reduce((a, b) => a + b, 0);
/** Tek beden ürünlerde stok "M" anahtarında tutulur. */
export const stockKey = (p: Product, size: string): Size => (p.oneSize ? "M" : (size as Size));

/** Belirli renk + beden stoğu. Tek beden ürünlerde beden "M"dir. */
export const variantStock = (p: Product, color: string, size: string) =>
  p.variants.find((v) => v.color === color && v.size === stockKey(p, size))?.stock ?? 0;
export const colorStock = (p: Product, color: string) =>
  p.variants.filter((v) => v.color === color).reduce((a, v) => a + v.stock, 0);

export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const productById = (id: number) => PRODUCTS.find((p) => p.id === id);
