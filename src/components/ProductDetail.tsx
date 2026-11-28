"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { COLORS, SIZES, type Category, type Product } from "@/lib/catalog";
import { colorStock, discountPct, finalPrice, money, money2, STORE, variantStock } from "@/lib/shop";
import type { SizeChart } from "@/lib/sizeChart";
import GarmentArt from "./GarmentArt";
import { IconClose, IconHeart } from "./Icons";
import { useShop } from "./ShopProvider";

type View = { key: string; label: string; scale: number; origin: string; bg: string };
const VIEWS: View[] = [
  { key: "on", label: "Ön görünüm", scale: 1, origin: "50% 50%", bg: "var(--cream)" },
  { key: "doku", label: "Kumaş detayı", scale: 2.4, origin: "50% 35%", bg: "#ebe4d8" },
  { key: "yaka", label: "Yaka detayı", scale: 2, origin: "50% 15%", bg: "var(--sand)" },
  { key: "stil", label: "Stüdyo", scale: 0.86, origin: "50% 60%", bg: "linear-gradient(180deg,#e9e1d3,#d8cfc0)" },
];

export default function ProductDetail({
  product: p,
  category,
  chart,
}: {
  product: Product;
  category: Category;
  chart: SizeChart | null;
}) {
  const { addToCart, favs, toggleFav } = useShop();
  const firstColor = p.colors.find((c) => colorStock(p, c) > 0) ?? p.colors[0];
  const [color, setColor] = useState(firstColor);
  const [size, setSize] = useState<string | null>(p.oneSize ? "Std" : null);
  const [view, setView] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState(false);
  const [chartOpen, setChartOpen] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const hex = COLORS[color];
  const fav = favs.includes(p.id);
  const sizes = p.oneSize ? ["Std"] : (SIZES as readonly string[]);
  const stockHere = size ? variantStock(p, color, size) : null;
  const soldOut = colorStock(p, color) === 0;
  const price = finalPrice(p);

  const pickColor = (c: string) => {
    setColor(c);
    if (size && !p.oneSize && variantStock(p, c, size) === 0) setSize(null);
  };

  const add = () => {
    if (!size) {
      setSizeError(true);
      document.getElementById("size-picker")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    addToCart(p.id, size, { color });
  };

  const step = useCallback((d: number) => setView((v) => (v + d + VIEWS.length) % VIEWS.length), []);
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, step]);

  const art = useMemo(() => <GarmentArt type={category.type} color={hex} name={p.name} decorative />, [category.type, hex, p.name]);
  const v = VIEWS[view];

  return (
    <div className="pdp">
      {/* Galeri */}
      <div className="pdp-gallery">
        <div className="thumbs" role="tablist" aria-label="Ürün görselleri">
          {VIEWS.map((t, i) => (
            <button key={t.key} role="tab" aria-selected={i === view} aria-label={t.label} className="thumb" style={{ background: t.bg }} onClick={() => setView(i)}>
              <div style={{ transform: `scale(${t.scale})`, transformOrigin: t.origin }}>{art}</div>
            </button>
          ))}
        </div>
        <div
          className={`main-img ${zoom ? "zooming" : ""}`}
          style={{ background: v.bg }}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
          }}
          onMouseLeave={() => setZoom(null)}
          onClick={() => setLightbox(true)}
          role="button"
          tabIndex={0}
          aria-label={`${v.label} — büyütmek için tıkla`}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setLightbox(true)}
        >
          <div className="tags">
            {p.isNew && <span className="tag">Yeni</span>}
            {p.salePrice && <span className="tag sale">-%{discountPct(p)}</span>}
          </div>
          <div
            className="img-inner"
            style={{
              transform: `scale(${v.scale * (zoom ? 2 : 1)})`,
              transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : v.origin,
            }}
          >
            {art}
          </div>
          <span className="img-hint">{zoom ? "Büyütmek için tıkla" : "Yakınlaştırmak için üzerine gel"}</span>
          <span className="img-note">Görsel yer tutucu — ürün fotoğrafı eklenecek</span>
          <div className="dots" aria-hidden="true">{VIEWS.map((_, i) => <i key={i} className={i === view ? "on" : ""} />)}</div>
          <button className="nav-arrow l" aria-label="Önceki görsel" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <button className="nav-arrow r" aria-label="Sonraki görsel" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
        </div>
      </div>

      {/* Bilgi */}
      <div className="pdp-info">
        <p className="eyebrow"><Link href={`/kategori/${category.slug}`}>{category.name}</Link></p>
        <h1>{p.name}</h1>
        <div className="pdp-price">
          {p.salePrice ? (
            <><span className="now sale">{money(p.salePrice)}</span><s>{money(p.price)}</s><span className="tag sale">-%{discountPct(p)}</span></>
          ) : (
            <span className="now">{money(p.price)}</span>
          )}
        </div>
        <div className="installment-box" style={{ marginTop: 4 }}>
          <span>Peşin fiyatına {STORE.installments} taksit</span>
          <b>{STORE.installments} x {money2(price / STORE.installments)}</b>
        </div>

        {/* Renk */}
        <div className="pdp-block">
          <div className="pdp-label"><span>Renk</span><b>{color}</b></div>
          <div className="pdp-colors" role="radiogroup" aria-label="Renk seç">
            {p.colors.map((c) => {
              const out = colorStock(p, c) === 0;
              return (
                <button key={c} role="radio" aria-checked={c === color} aria-label={`${c}${out ? " (tükendi)" : ""}`} title={c}
                  className={out ? "out" : ""} style={{ background: COLORS[c] }} onClick={() => pickColor(c)} />
              );
            })}
          </div>
        </div>

        {/* Beden */}
        {!p.oneSize && (
          <div className="pdp-block" id="size-picker">
            <div className="pdp-label">
              <span>Beden</span>
              {chart && <button className="link-btn" onClick={() => setChartOpen(true)}>Beden tablosu</button>}
            </div>
            <div className="pdp-sizes" role="radiogroup" aria-label="Beden seç" aria-invalid={sizeError || undefined}>
              {sizes.map((s) => {
                const n = variantStock(p, color, s);
                return (
                  <button key={s} role="radio" aria-checked={size === s} disabled={n === 0}
                    aria-label={`${s}${n === 0 ? " (stokta yok)" : n <= 2 ? ` (son ${n})` : ""}`}
                    onClick={() => { setSize(s); setSizeError(false); }}>
                    {s}
                    {n > 0 && n <= 2 && <small>Son {n}</small>}
                  </button>
                );
              })}
            </div>
            {sizeError && <p className="field-error" role="alert">Lütfen bir beden seç.</p>}
          </div>
        )}

        <p className="stock-line" aria-live="polite">
          {soldOut ? (
            <span className="bad">Bu renk tükendi</span>
          ) : stockHere === null ? (
            <span>Stok durumunu görmek için beden seç</span>
          ) : stockHere <= 3 ? (
            <span className="warn">● Son {stockHere} ürün</span>
          ) : (
            <span className="ok">● Stokta</span>
          )}
        </p>

        <div className="pdp-actions">
          <button className="btn btn-dark" onClick={add} disabled={soldOut} style={{ flex: 1 }}>
            {soldOut ? "Tükendi" : "Sepete Ekle"}
          </button>
          <button className={`fav-big ${fav ? "on" : ""}`} aria-pressed={fav} aria-label={fav ? "Favorilerden çıkar" : "Favorilere ekle"} onClick={() => toggleFav(p.id)}>
            <IconHeart />
          </button>
        </div>

        <ul className="pdp-perks">
          <li>Tüm siparişlerde <b>ücretsiz kargo</b></li>
          <li>14 gün içinde <b>ücretsiz iade</b></li>
          <li>Peşin fiyatına <b>{STORE.installments} taksit</b></li>
        </ul>

        <div className="acc">
          <details open>
            <summary>Ürün açıklaması</summary>
            <p>{p.description}</p>
          </details>
          <details>
            <summary>Kumaş & bakım</summary>
            <p><b>İçerik:</b> {p.material}</p>
            <p><b>Bakım:</b> {p.care}</p>
          </details>
          <details>
            <summary>Kargo & iade</summary>
            <p>Tüm siparişlerde kargo ücretsizdir. Siparişler 1–3 iş günü içinde kargoya verilir. Ürünü teslim aldıktan sonra 14 gün içinde ücretsiz iade edebilirsin.</p>
          </details>
          <p className="sku">Ürün kodu: {p.variants.find((x) => x.color === color && x.size === (size && size !== "Std" ? size : "M"))?.sku}</p>
        </div>
      </div>

      {/* Mobil sabit sepete ekle */}
      <div className="pdp-sticky">
        <div><b>{money(price)}</b><span>{color}{size && size !== "Std" ? ` · ${size}` : ""}</span></div>
        <button className="btn btn-dark" onClick={add} disabled={soldOut}>{soldOut ? "Tükendi" : size ? "Sepete Ekle" : "Beden Seç"}</button>
      </div>

      {/* Beden tablosu */}
      {chart && chartOpen && (
        <div className="modal-wrap" role="dialog" aria-modal="true" aria-labelledby="chart-h" onClick={() => setChartOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="d-head" style={{ padding: "0 0 16px" }}>
              <h2 id="chart-h">Beden Tablosu</h2>
              <button className="icon-btn" autoFocus onClick={() => setChartOpen(false)} aria-label="Kapat"><IconClose /></button>
            </div>
            <div className="table-wrap">
              <table className="size-table">
                <thead><tr>{chart.columns.map((c) => <th key={c} scope="col">{c}{c !== "Beden" && " (cm)"}</th>)}</tr></thead>
                <tbody>
                  {chart.rows.map((r) => (
                    <tr key={String(r[0])} className={r[0] === size ? "sel" : ""}>
                      {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="note" style={{ marginTop: 14 }}>{chart.note} Ölçüler örnektir; gerçek kalıp ölçüleriyle güncellenecek.</p>
          </div>
        </div>
      )}

      {/* Tam ekran galeri */}
      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Ürün görseli" onClick={() => setLightbox(false)}>
          <button className="icon-btn lb-close" autoFocus aria-label="Kapat" onClick={() => setLightbox(false)}><IconClose /></button>
          <button className="nav-arrow l" aria-label="Önceki görsel" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <div className="lb-img" style={{ background: v.bg }} onClick={(e) => e.stopPropagation()}>
            <div style={{ transform: `scale(${v.scale})`, transformOrigin: v.origin }}>{art}</div>
          </div>
          <button className="nav-arrow r" aria-label="Sonraki görsel" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
          <p className="lb-cap">{v.label} · {view + 1}/{VIEWS.length}</p>
        </div>
      )}
    </div>
  );
}
