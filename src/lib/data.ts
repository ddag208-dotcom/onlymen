import { CATEGORIES, LOOKS, PRODUCTS } from "./catalog";

/**
 * Veri erişim katmanı.
 * Şimdilik demo katalogdan okur. 4. aşamada bu fonksiyonların içi
 * Supabase sorgularıyla değiştirilecek; sayfalar aynı kalacak.
 */
export async function getProducts() {
  return PRODUCTS;
}
export async function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}
export async function getCategories() {
  return CATEGORIES;
}
export async function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug) ?? null;
}
export async function getLooks() {
  return LOOKS.map((l) => ({
    name: l.name,
    products: l.productIds.map((id) => PRODUCTS.find((p) => p.id === id)!).filter(Boolean),
  }));
}
