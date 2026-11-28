import type { Metadata } from "next";
import ProductListing from "@/components/ProductListing";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Koleksiyon",
  description: "ONLY MEN erkek giyim koleksiyonu: tişört, hoodie, gömlek, pantolon, jean, ceket ve mont.",
  alternates: { canonical: "/koleksiyon" },
};

export default async function Page() {
  const products = await getProducts();
  return <ProductListing products={products} title="Koleksiyon" description="Tüm sezon parçaları tek yerde." activeCategory="all" />;
}
