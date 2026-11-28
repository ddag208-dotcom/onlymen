import type { Metadata } from "next";
import ProductListing from "@/components/ProductListing";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = { title: "Favorilerim", robots: { index: false } };

export default async function Page() {
  const products = await getProducts();
  return <ProductListing products={products} title="Favorilerim" description="Beğendiğin ürünler (şimdilik bu tarayıcıda saklanır; üyelikle hesabına bağlanacak)." favoritesOnly />;
}
