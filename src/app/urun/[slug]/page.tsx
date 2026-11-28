import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductDetail from "@/components/ProductDetail";
import { getCategory, getProduct, getProducts } from "@/lib/data";
import { finalPrice, STORE, totalStock } from "@/lib/shop";
import { sizeChartFor } from "@/lib/sizeChart";

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/urun/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  const c = await getCategory(p.category);
  return {
    title: `${p.name} — Erkek ${c?.name ?? ""}`.trim(),
    description: `${p.description} ${p.colors.join(", ")} renk seçenekleri. Ücretsiz kargo, peşin fiyatına ${STORE.installments} taksit.`,
    alternates: { canonical: `/urun/${p.slug}` },
    openGraph: { title: p.name, description: p.description, url: `/urun/${p.slug}`, type: "website" },
  };
}

export default async function Page({ params }: PageProps<"/urun/[slug]">) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const category = (await getCategory(p.category))!;
  const all = await getProducts();
  // Benzer ürünler: önce aynı kategori, sonra aynı gruptaki diğer kategoriler
  const similar = [
    ...all.filter((x) => x.category === p.category && x.id !== p.id),
    ...all.filter((x) => x.category !== p.category && x.bestseller),
  ].slice(0, 4);

  const url = `${STORE.siteUrl}/urun/${p.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    sku: `OM-${String(p.id).padStart(4, "0")}`,
    brand: { "@type": "Brand", name: STORE.name },
    category: category.name,
    color: p.colors.join(", "),
    material: p.material,
    url,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "TRY",
      price: finalPrice(p).toFixed(2),
      availability: totalStock(p) > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "TRY" },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "TR" },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "TR",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 14,
        returnFees: "https://schema.org/FreeReturn",
      },
    },
  };
  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: STORE.siteUrl },
      { "@type": "ListItem", position: 2, name: category.name, item: `${STORE.siteUrl}/kategori/${category.slug}` },
      { "@type": "ListItem", position: 3, name: p.name, item: url },
    ],
  };
  const ld = (o: object) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(jsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(crumbsLd)} />
      <nav className="crumbs" aria-label="Sayfa yolu">
        <Link href="/">Ana Sayfa</Link><span>/</span>
        <Link href={`/kategori/${category.slug}`}>{category.name}</Link><span>/</span>
        <span aria-current="page">{p.name}</span>
      </nav>
      <ProductDetail product={p} category={category} chart={sizeChartFor(category)} />
      <section className="block" aria-labelledby="sim-h">
        <div className="sec-head">
          <div><p className="eyebrow">Bunları da beğenebilirsin</p><h2 id="sim-h">Benzer Ürünler</h2></div>
          <Link className="link-u" href={`/kategori/${category.slug}`}>Tümünü Gör</Link>
        </div>
        <div className="grid">{similar.map((x) => <ProductCard key={x.id} p={x} />)}</div>
      </section>
    </div>
  );
}
