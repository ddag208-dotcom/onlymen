import type { Metadata } from "next";
import ProductListing from "@/components/ProductListing";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "İndirim",
  description: "ONLY MEN İndirim — Sınırlı stoklu fırsatlar.",
  alternates: { canonical: "/indirim" },
};

export default async function Page() {
  const products = (await getProducts()).filter((p) => p.salePrice);
  return <ProductListing products={products} title="İndirim" description="Sınırlı stoklu fırsatlar." />;
}
