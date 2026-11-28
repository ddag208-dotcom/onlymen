"use client";

import { useState } from "react";
import { COLORS, type Product } from "@/lib/catalog";
import { categoryBySlug, finalPrice, money, money2, STORE } from "@/lib/shop";
import GarmentArt from "./GarmentArt";
import { useShop } from "./ShopProvider";

export function Looks({ looks }: { looks: { name: string; products: Product[] }[] }) {
  const { addToCart, showToast } = useShop();
  const addLook = (products: Product[]) => {
    let added = 0;
    for (const p of products) {
      const size = p.oneSize ? "Std" : ["M", "L", "S", "XL", "XS", "XXL"].find((s) => p.stock[s as keyof Product["stock"]] > 0);
      if (size && addToCart(p.id, size, { silent: true })) added++;
    }
    showToast(added ? "Kombin sepete eklendi (varsayılan bedenler — sepette değiştirebilirsin)" : "Bu kombin için stok yok", added > 0);
  };
  return (
    <section className="block wrap" id="kombinler" aria-labelledby="look-h">
      <div className="sec-head">
        <div><p className="eyebrow">Hazır görünümler</p><h2 id="look-h">Kombinler</h2></div>
      </div>
      <div className="looks">
        {looks.map((l) => {
          const total = l.products.reduce((a, p) => a + finalPrice(p), 0);
          return (
            <article className="look" key={l.name}>
              <div className="stage" aria-hidden="true">
                {l.products.map((p) => (
                  <div className="pc" key={p.id}><GarmentArt type={categoryBySlug(p.category)!.type} color={COLORS[p.colors[0]]} name={p.name} decorative /></div>
                ))}
              </div>
              <h3>{l.name}</h3>
              <ul>{l.products.map((p) => <li key={p.id}><span>{p.name}</span><span>{money(finalPrice(p))}</span></li>)}</ul>
              <div className="foot">
                <div><b>{money(total)}</b><span className="inst">{STORE.installments} x {money2(total / STORE.installments)}</span></div>
                <button className="btn btn-dark" onClick={() => addLook(l.products)}>Kombini Sepete Ekle</button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function Newsletter() {
  const [msg, setMsg] = useState("");
  const [email, setEmail] = useState("");
  return (
    <section className="block news" aria-labelledby="nl-h">
      <div className="wrap">
        <p className="eyebrow">ONLY MEN Bülten</p>
        <h2 id="nl-h">Yeni koleksiyonları<br />ilk sen gör.</h2>
        <p>Lansmanlar, özel kampanyalar ve stil notları. Ayda en fazla iki e-posta.</p>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setMsg(
              /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
                ? "Teşekkürler! (Abonelik henüz kaydedilmiyor — e-posta servisi sonraki aşamada bağlanacak.)"
                : "Lütfen geçerli bir e-posta adresi gir.",
            );
          }}
        >
          <label className="sr-only" htmlFor="nlEmail">E-posta adresi</label>
          <input id="nlEmail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-posta adresin" autoComplete="email" required />
          <button type="submit">Abone Ol →</button>
        </form>
        <p className="form-msg" role="status" aria-live="polite">{msg}</p>
      </div>
    </section>
  );
}
