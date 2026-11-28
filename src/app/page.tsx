import { CategoryGrid, Campaign, Hero, ProductSection, Reviews, Values } from "@/components/HomeSections";
import { Looks, Newsletter } from "@/components/Interactive";
import { getCategories, getLooks, getProducts } from "@/lib/data";

export default async function HomePage() {
  const [products, categories, looks] = await Promise.all([getProducts(), getCategories(), getLooks()]);
  const counts = Object.fromEntries(categories.map((c) => [c.slug, products.filter((p) => p.category === c.slug).length]));
  return (
    <>
      <Hero />
      <Values />
      <ProductSection id="bs-h" eyebrow="Bu hafta en çok tercih edilenler" title="Çok Satanlar" href="/cok-satanlar" products={products.filter((p) => p.bestseller).slice(0, 8)} />
      <CategoryGrid categories={categories} counts={counts} />
      <Campaign />
      <ProductSection id="new-h" eyebrow="Az önce geldi" title="Yeni Gelenler" href="/yeni-gelenler" products={products.filter((p) => p.isNew).slice(0, 8)} />
      <Looks looks={looks} />
      <Reviews />
      <Newsletter />
    </>
  );
}
