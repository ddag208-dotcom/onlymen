import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductListing from "@/components/ProductListing";
import { getCategories, getCategory, getProducts } from "@/lib/data";

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/kategori/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCategory(slug);
  if (!c) return {};
  return {
    title: `Erkek ${c.name}`,
    description: `ONLY MEN erkek ${c.name.toLocaleLowerCase("tr")} modelleri. ${c.description} Ücretsiz kargo, peşin fiyatına 3 taksit.`,
    alternates: { canonical: `/kategori/${c.slug}` },
  };
}

export default async function Page({ params }: PageProps<"/kategori/[slug]">) {
  const { slug } = await params;
  const c = await getCategory(slug);
  if (!c) notFound();
  const products = (await getProducts()).filter((p) => p.category === c.slug);
  return <ProductListing products={products} title={c.name} description={c.description} activeCategory={c.slug} />;
}
