import type { Metadata } from "next";
import ProductListing from "@/components/ProductListing";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Çok Satanlar",
  description: "ONLY MEN Çok Satanlar — En çok tercih edilen parçalar.",
  alternates: { canonical: "/cok-satanlar" },
};

export default async function Page() {
  const products = (await getProducts()).filter((p) => p.bestseller);
  return <ProductListing products={products} title="Çok Satanlar" description="En çok tercih edilen parçalar." />;
}
