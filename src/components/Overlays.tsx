"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES } from "@/lib/catalog";
import { finalPrice, money, money2, productById, STORE, categoryBySlug } from "@/lib/shop";
import { COLORS } from "@/lib/catalog";
import GarmentArt from "./GarmentArt";
import { IconClose, IconSearch } from "./Icons";
import { useShop } from "./ShopProvider";

function CartDrawer() {
  const { cart, panel, closePanel, setQty, removeLine } = useShop();
  const open = panel === "cart";
  const count = cart.reduce((a, l) => a + l.qty, 0);
  const subtotal = cart.reduce((a, l) => {
    const p = productById(l.id);
    return a + (p ? finalPrice(p) * l.qty : 0);
  }, 0);

  return (
    <aside className={`drawer ${open ? "open" : ""}`} aria-label="Sepet" aria-hidden={!open} inert={!open}>
      <div className="d-head">
        <h2>Sepetin {count > 0 && <span style={{ fontSize: 16, color: "var(--mute)" }}>({count})</span>}</h2>
        <button className="icon-btn" onClick={closePanel} aria-label="Sepeti kapat"><IconClose /></button>
      </div>
      <div className="d-body">
        {count === 0 ? (
          <div className="empty" style={{ padding: "60px 0" }}>
            <b>Sepetin boş</b>Sezonun yeni parçalarına göz at.<br /><br />
            <Link href="/koleksiyon" className="btn btn-dark" onClick={closePanel}>Alışverişe Başla</Link>
          </div>
        ) : (
          cart.map((l, i) => {
            const p = productById(l.id);
            if (!p) return null;
            const cat = categoryBySlug(p.category)!;
            return (
              <div className="line-item" key={`${l.id}-${l.size}`}>
                <div className="thumb"><GarmentArt type={cat.type} color={COLORS[l.color]} name={p.name} decorative /></div>
                <div>
                  <h4>{p.name}</h4>
                  <p className="meta">{l.color} · {l.size === "Std" ? "Standart" : l.size}</p>
                  <div className="qty">
                    <button onClick={() => setQty(i, l.qty - 1)} aria-label="Azalt">−</button>
                    <span aria-live="polite">{l.qty}</span>
                    <button onClick={() => setQty(i, l.qty + 1)} aria-label="Arttır">+</button>
                  </div>
                  <button className="rm" onClick={() => removeLine(i)}>Kaldır</button>
                </div>
                <p className="price">{money(finalPrice(p) * l.qty)}</p>
              </div>
            );
          })
        )}
      </div>
      {count > 0 && (
        <div className="d-foot">
          <div className="row"><span>Ara toplam</span><span>{money2(subtotal)}</span></div>
          <div className="row"><span>Kargo</span><span style={{ color: "var(--olive)", fontWeight: 600 }}>Ücretsiz</span></div>
          <div className="row total"><span>Toplam</span><span>{money2(subtotal)}</span></div>
          <div className="installment-box">
            <span>Peşin fiyatına {STORE.installments} taksit</span>
            <b>{STORE.installments} x {money2(subtotal / STORE.installments)}</b>
          </div>
          <button className="btn btn-dark" disabled aria-disabled="true">Ödemeye Geç</button>
          <p className="note">
            <b>Demo sepet.</b> Sepet şimdilik yalnızca tarayıcında tutulur. Fiyat/stok sunucu doğrulaması, kupon ve
            iyzico/PayTR ödemesi (taksit dahil) sonraki aşamalarda eklenecek; şu an ödeme alınmaz.
          </p>
        </div>
      )}
    </aside>
  );
}

function MobileNav() {
  const { panel, closePanel } = useShop();
  const open = panel === "menu";
  const group = (title: string, g: string) => (
    <details>
      <summary>{title}</summary>
      <div>
        {CATEGORIES.filter((c) => c.group === g).map((c) => (
          <Link key={c.slug} href={`/kategori/${c.slug}`} onClick={closePanel}>{c.name}</Link>
        ))}
      </div>
    </details>
  );
  return (
    <aside className={`drawer left ${open ? "open" : ""}`} aria-label="Mobil menü" aria-hidden={!open} inert={!open}>
      <div className="d-head">
        <span className="logo" style={{ fontSize: 20 }}>ONLY</span>
        <button className="icon-btn" onClick={closePanel} aria-label="Menüyü kapat"><IconClose /></button>
      </div>
      <div className="d-body mnav">
        {group("Üst Giyim", "ust")}
        {group("Alt Giyim", "alt")}
        {group("Dış Giyim", "dis")}
        <details>
          <summary>Koleksiyonlar</summary>
          <div>
            <Link href="/yeni-gelenler" onClick={closePanel}>Yeni Gelenler</Link>
            <Link href="/cok-satanlar" onClick={closePanel}>Çok Satanlar</Link>
            <Link href="/#kombinler" onClick={closePanel}>Kombinler</Link>
          </div>
        </details>
        <Link href="/kategori/aksesuar" onClick={closePanel}>Aksesuar</Link>
        <Link href="/indirim" onClick={closePanel}>İndirim</Link>
        <Link href="/favoriler" onClick={closePanel}>Favorilerim</Link>
      </div>
    </aside>
  );
}

function SearchOverlay() {
  const { panel, closePanel } = useShop();
  const open = panel === "search";
  const router = useRouter();
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) setTimeout(() => ref.current?.focus(), 200);
  }, [open]);
  const go = (v: string) => {
    const s = v.trim();
    if (!s) return;
    closePanel();
    router.push(`/arama?q=${encodeURIComponent(s)}`);
  };
  return (
    <div className={`search-ov ${open ? "open" : ""}`} aria-hidden={!open} inert={!open} role="dialog" aria-label="Ürün ara">
      <div className="wrap">
        <form role="search" onSubmit={(e) => { e.preventDefault(); go(q); }}>
          <IconSearch />
          <label className="sr-only" htmlFor="searchInput">Ara</label>
          <input id="searchInput" ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ne arıyorsun?" autoComplete="off" />
          <button type="button" className="icon-btn" onClick={closePanel} aria-label="Aramayı kapat"><IconClose /></button>
        </form>
        <div className="suggest">
          <span style={{ color: "var(--mute)", padding: "6px 0" }}>Popüler:</span>
          {["hoodie", "oversize", "kaban", "keten", "siyah"].map((s) => (
            <button key={s} onClick={() => go(s)}>{s}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Toast() {
  const { toast, openPanel } = useShop();
  return (
    <div className={`toast ${toast ? "on" : ""}`} role="status" aria-live="polite">
      <span>{toast?.msg}</span>
      {toast?.cta && <button onClick={() => openPanel("cart")}>Sepete git</button>}
    </div>
  );
}

export default function Overlays() {
  const { panel, closePanel } = useShop();
  return (
    <>
      <div className={`scrim ${panel ? "on" : ""}`} onClick={closePanel} />
      <CartDrawer />
      <MobileNav />
      <SearchOverlay />
      <Toast />
      <div className="demo-pill"><i />Demo · Ürünler örnek veridir</div>
    </>
  );
}
