"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORIES, COLORS, SIZES, type Product } from "@/lib/catalog";
import { categoryBySlug, discountPct, finalPrice, money, totalStock } from "@/lib/shop";
import { IconClose } from "./Icons";
import ProductCard from "./ProductCard";
import { useShop } from "./ShopProvider";

type Sort = "rec" | "new" | "asc" | "desc" | "disc";
const MAX = 6000;

export default function ProductListing({
  products,
  title,
  description,
  activeCategory = null,
  favoritesOnly = false,
  query = "",
}: {
  products: Product[];
  title: string;
  description: string;
  activeCategory?: string | null;
  favoritesOnly?: boolean;
  query?: string;
}) {
  const { favs, panel, openPanel, closePanel } = useShop();
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [max, setMax] = useState(MAX);
  const [inStock, setInStock] = useState(false);
  const [sale, setSale] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  const [sort, setSort] = useState<Sort>("rec");

  const toggle = (arr: string[], v: string, set: (a: string[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const reset = () => { setSizes([]); setColors([]); setMax(MAX); setInStock(false); setSale(false); setOnlyNew(false); };

  const list = useMemo(() => {
    let l = products.slice();
    if (favoritesOnly) l = l.filter((p) => favs.includes(p.id));
    if (query) {
      const q = query.toLocaleLowerCase("tr");
      l = l.filter((p) => `${p.name} ${categoryBySlug(p.category)?.name} ${p.colors.join(" ")}`.toLocaleLowerCase("tr").includes(q));
    }
    l = l.filter((p) => finalPrice(p) <= max);
    if (sizes.length) l = l.filter((p) => !p.oneSize && sizes.some((s) => p.stock[s as keyof Product["stock"]] > 0));
    if (colors.length) l = l.filter((p) => p.colors.some((c) => colors.includes(c)));
    if (inStock) l = l.filter((p) => totalStock(p) > 0);
    if (sale) l = l.filter((p) => p.salePrice);
    if (onlyNew) l = l.filter((p) => p.isNew);
    const by: Record<Sort, (a: Product, b: Product) => number> = {
      rec: (a, b) => Number(!!b.bestseller) - Number(!!a.bestseller) || a.id - b.id,
      new: (a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.id - a.id,
      asc: (a, b) => finalPrice(a) - finalPrice(b),
      desc: (a, b) => finalPrice(b) - finalPrice(a),
      disc: (a, b) => discountPct(b) - discountPct(a),
    };
    return l.sort(by[sort]);
  }, [products, favoritesOnly, favs, query, max, sizes, colors, inStock, sale, onlyNew, sort]);

  const filtersOpen = panel === "filters";

  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Sayfa yolu">
        <Link href="/">Ana Sayfa</Link><span>/</span><span aria-current="page">{title}</span>
      </nav>
      <div className="list-head">
        <div><h1>{title}</h1><p>{description}</p></div>
      </div>
      <nav className="chips" aria-label="Kategoriler">
        <Link className="chip" href="/koleksiyon" aria-current={activeCategory === "all" ? "page" : undefined} data-on={activeCategory === "all"}>Tümü</Link>
        {CATEGORIES.map((c) => (
          <Link key={c.slug} className="chip" href={`/kategori/${c.slug}`} aria-current={activeCategory === c.slug ? "page" : undefined} data-on={activeCategory === c.slug}>
            {c.name}
          </Link>
        ))}
      </nav>
      <div className="toolbar">
        <button className="filter-toggle" onClick={() => openPanel("filters")}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" /></svg> Filtrele
        </button>
        <span aria-live="polite">{list.length} ürün</span>
        <label>Sırala:{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="rec">Önerilen</option>
            <option value="new">En yeniler</option>
            <option value="asc">Fiyat: Artan</option>
            <option value="desc">Fiyat: Azalan</option>
            <option value="disc">En yüksek indirim</option>
          </select>
        </label>
      </div>

      <div className="layout">
        <aside className={`filters ${filtersOpen ? "open" : ""}`} aria-label="Filtreler">
          <div className="filters-head">
            <h2 className="serif" style={{ fontSize: 24 }}>Filtreler</h2>
            <button className="icon-btn" onClick={closePanel} aria-label="Filtreleri kapat"><IconClose /></button>
          </div>
          <div className="f-group">
            <h3>Fiyat</h3>
            <input type="range" className="range" min={0} max={MAX} step={100} value={max} onChange={(e) => setMax(+e.target.value)} aria-label="Maksimum fiyat" />
            <div className="range-vals"><span>0 ₺</span><span>{money(max)}&apos;ye kadar</span></div>
          </div>
          <div className="f-group">
            <h3>Beden</h3>
            <div className="f-sizes">
              {SIZES.map((s) => <button key={s} aria-pressed={sizes.includes(s)} onClick={() => toggle(sizes, s, setSizes)}>{s}</button>)}
            </div>
          </div>
          <div className="f-group">
            <h3>Renk</h3>
            <div className="f-colors">
              {Object.entries(COLORS).map(([n, hex]) => (
                <button key={n} aria-pressed={colors.includes(n)} aria-label={n} title={n} style={{ background: hex }} onClick={() => toggle(colors, n, setColors)} />
              ))}
            </div>
          </div>
          <div className="f-group">
            <h3>Stok & Fırsat</h3>
            <label className="check"><input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /> Sadece stokta olanlar</label>
            <label className="check"><input type="checkbox" checked={sale} onChange={(e) => setSale(e.target.checked)} /> İndirimli ürünler</label>
            <label className="check"><input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} /> Yeni gelenler</label>
          </div>
          <button className="clear" onClick={reset}>Tüm filtreleri temizle</button>
        </aside>

        <div className="grid three">
          {list.length ? (
            list.map((p) => <ProductCard key={p.id} p={p} />)
          ) : (
            <div className="empty">
              <b>{favoritesOnly && !favs.length ? "Henüz favorin yok" : "Sonuç bulunamadı"}</b>
              Filtreleri değiştirerek tekrar dene.<br /><br />
              <button className="btn btn-dark" onClick={reset}>Filtreleri temizle</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
