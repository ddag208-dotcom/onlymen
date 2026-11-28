import type { Metadata } from "next";
import { Suspense } from "react";
import ProductListing from "@/components/ProductListing";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = { title: "Arama", robots: { index: false } };

async function Results({ searchParams }: { searchParams: PageProps<"/arama">["searchParams"] }) {
  const sp = await searchParams;
  const q = (typeof sp.q === "string" ? sp.q : "").slice(0, 80);
  const products = await getProducts();
  return <ProductListing key={q} products={products} title={q ? `“${q}”` : "Arama"} description="Arama sonuçları" query={q} />;
}

export default function Page({ searchParams }: PageProps<"/arama">) {
  return (
    <Suspense fallback={<div className="wrap empty" style={{ padding: "120px 20px" }}>Aranıyor…</div>}>
      <Results searchParams={searchParams} />
    </Suspense>
  );
}
