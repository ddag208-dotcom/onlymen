"use client";

import Link from "next/link";
import { COLORS, SIZES, type Product } from "@/lib/catalog";
import { categoryBySlug, discountPct, finalPrice, money, money2, STORE, totalStock } from "@/lib/shop";
import GarmentArt from "./GarmentArt";
import { IconHeart } from "./Icons";
import { useShop } from "./ShopProvider";

export default function ProductCard({ p }: { p: Product }) {
  const { favs, toggleFav, addToCart } = useShop();
  const cat = categoryBySlug(p.category)!;
  const stock = totalStock(p);
  const out = stock === 0;
  const low = !out && stock <= 6;
  const fav = favs.includes(p.id);
  const light = p.colors[0] === "Beyaz" || p.colors[0] === "Krem";

  return (
    <article className="card">
      <div className="media" style={{ background: light ? "#e9e4db" : undefined }}>
        <div className="tags">
          {p.isNew && <span className="tag">Yeni</span>}
          {p.salePrice && <span className="tag sale">-%{discountPct(p)}</span>}
          {out && <span className="tag dark">Tükendi</span>}
        </div>
        <button className="fav" aria-pressed={fav} aria-label={`${p.name} ${fav ? "favorilerden çıkar" : "favorilere ekle"}`} onClick={() => toggleFav(p.id)}>
          <IconHeart />
        </button>
        <Link href={`/urun/${p.slug}`} className="art" aria-label={p.name} tabIndex={-1}><GarmentArt type={cat.type} color={COLORS[p.colors[0]]} name={p.name} decorative /></Link>
        {!out && (
          <div className="quick">
            <p>Hızlı ekle · Beden seç</p>
            <div className="sizes">
              {p.oneSize ? (
                <button className="sz" onClick={() => addToCart(p.id, "Std")}>Standart</button>
              ) : (
                SIZES.map((s) => (
                  <button
                    key={s}
                    className="sz"
                    disabled={!p.stock[s]}
                    aria-label={`${s} beden sepete ekle${p.stock[s] ? "" : " (stokta yok)"}`}
                    onClick={() => addToCart(p.id, s)}
                  >
                    {s}
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>
      <div className="info">
        <div>
          <h3><Link href={`/urun/${p.slug}`} className="card-link">{p.name}</Link></h3>
          <p className="cat">
            {cat.name}
            {low && <> · <span className="stock-low">Son {stock} ürün</span></>}
          </p>
        </div>
        <p className="price">
          {p.salePrice ? (
            <><span className="now sale">{money(p.salePrice)}</span><s>{money(p.price)}</s></>
          ) : (
            <span className="now">{money(p.price)}</span>
          )}
          <span className="inst">{STORE.installments} x {money2(finalPrice(p) / STORE.installments)}</span>
        </p>
      </div>
      <div className="swatches" aria-label={`Renkler: ${p.colors.join(", ")}`}>
        {p.colors.map((c) => <span key={c} className="sw" style={{ background: COLORS[c] }} title={c} />)}
      </div>
    </article>
  );
}
