import type { Metadata } from "next";
import ProductListing from "@/components/ProductListing";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Yeni Gelenler",
  description: "ONLY MEN Yeni Gelenler — Sezonun en yeni parçaları.",
  alternates: { canonical: "/yeni-gelenler" },
};

export default async function Page() {
  const products = (await getProducts()).filter((p) => p.isNew);
  return <ProductListing products={products} title="Yeni Gelenler" description="Sezonun en yeni parçaları." />;
}
