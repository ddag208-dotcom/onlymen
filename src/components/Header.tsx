"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import GarmentArt from "./GarmentArt";
import { IconBag, IconChevron, IconHeart, IconMenu, IconSearch, IconUser } from "./Icons";
import { useShop } from "./ShopProvider";

const UST = [["tisort", "Tişört"], ["oversize-tisort", "Oversize Tişört"], ["sweatshirt", "Sweatshirt"], ["hoodie", "Hoodie"], ["gomlek", "Gömlek"]];
const ALT = [["pantolon", "Pantolon"], ["jean", "Jean"], ["sort", "Şort"]];
const DIS = [["ceket", "Ceket"], ["mont", "Mont & Kaban"]];

const list = (items: string[][]) => (
  <ul>
    {items.map(([slug, name]) => (
      <li key={slug + name}><Link href={`/kategori/${slug}`}>{name}</Link></li>
    ))}
  </ul>
);

export default function Header() {
  const { cart, favs, openPanel, showToast } = useShop();
  const pathname = usePathname();
  // Sayfa değişince açık kalan açılır menüyü kapat (klavye odağını bırak)
  useEffect(() => {
    (document.activeElement as HTMLElement | null)?.blur();
  }, [pathname]);
  const count = cart.reduce((a, l) => a + l.qty, 0);
  const cur = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined);

  return (
    <header className="site">
      <div className="wrap hdr">
        <div style={{ display: "flex", alignItems: "center", gap: 8, height: "100%" }}>
          <button className="icon-btn burger" aria-label="Menüyü aç" onClick={() => openPanel("menu")}><IconMenu /></button>
          <nav className="nav" aria-label="Ana menü">
            <div className="dd">
              <Link href="/koleksiyon" aria-current={cur("/koleksiyon") ?? cur("/kategori")} aria-haspopup="true">
                <span className="u">Giyim</span><IconChevron />
              </Link>
              <div className="panel"><div className="panel-in">
                <div><h4>Üst Giyim</h4>{list(UST)}</div>
                <div><h4>Alt Giyim</h4>{list(ALT)}</div>
                <div>
                  <h4>Dış Giyim</h4>{list(DIS)}
                  <h4 style={{ marginTop: 26 }}>Tümü</h4>
                  <ul><li><Link href="/koleksiyon">Tüm Ürünler</Link></li></ul>
                </div>
                <Link className="promo" href="/kategori/mont">
                  <div><span className="eyebrow">Kış 2026</span><b>Kaban & Mont Seçkisi</b><span className="l">Keşfet</span></div>
                  <div><GarmentArt type="coat" color="#4b545e" name="Kaban" decorative /></div>
                </Link>
              </div></div>
            </div>

            <div className="dd">
              <Link href="/yeni-gelenler" aria-current={cur("/yeni-gelenler") ?? cur("/cok-satanlar")} aria-haspopup="true">
                <span className="u">Koleksiyonlar</span><IconChevron />
              </Link>
              <div className="panel"><div className="panel-in two">
                <div><h4>Seçkiler</h4><ul>
                  <li><Link href="/yeni-gelenler">Yeni Gelenler</Link></li>
                  <li><Link href="/cok-satanlar">Çok Satanlar</Link></li>
                  <li><Link href="/#kombinler">Kombinler</Link></li>
                </ul></div>
                <div><h4>Sezon</h4>{list([["mont", "Kış 2026"], ["gomlek", "Ofis Şıklığı"], ["hoodie", "Rahat Gün"]])}</div>
                <Link className="promo" href="/#kombinler">
                  <div><span className="eyebrow">Hazır görünümler</span><b>Kombinini tek tıkla tamamla</b><span className="l">Kombinlere Git</span></div>
                  <div><GarmentArt type="jacket" color="#6d7157" name="Ceket" decorative /></div>
                </Link>
              </div></div>
            </div>

            <div className="dd">
              <Link href="/kategori/aksesuar" aria-current={cur("/kategori/aksesuar")} aria-haspopup="true">
                <span className="u">Aksesuar</span><IconChevron />
              </Link>
              <div className="panel"><div className="panel-in two">
                <div><h4>Aksesuar</h4>{list([["aksesuar", "Bere & Şapka"], ["aksesuar", "Kemer"], ["aksesuar", "Tümü"]])}</div>
                <div><h4>Hizmetler</h4><ul>
                  <li><span>Ücretsiz kargo</span></li>
                  <li><span>Peşin fiyatına 3 taksit</span></li>
                  <li><span>14 gün iade</span></li>
                </ul></div>
                <Link className="promo" href="/kategori/aksesuar">
                  <div><span className="eyebrow">Tamamlayıcılar</span><b>Merino bere ve deri kemer</b><span className="l">Keşfet</span></div>
                  <div><GarmentArt type="acc" color="#9a5b45" name="Bere" decorative /></div>
                </Link>
              </div></div>
            </div>

            <div className="dd">
              <Link href="/indirim" aria-current={cur("/indirim")}><span className="u">İndirim</span></Link>
            </div>
          </nav>
        </div>

        <Link href="/" className="logo" aria-label="ONLY MEN ana sayfa">ONLY<small>MEN · İSTANBUL</small></Link>

        <div className="icons">
          <button className="icon-btn" aria-label="Ara" onClick={() => openPanel("search")}><IconSearch /></button>
          <button className="icon-btn hide-sm" aria-label="Hesabım" onClick={() => showToast("Üyelik sistemi 4. aşamada Supabase ile aktif olacak.")}><IconUser /></button>
          <Link className="icon-btn" aria-label={`Favoriler (${favs.length})`} href="/favoriler">
            <IconHeart /><span className={`badge ${favs.length ? "on" : ""}`}>{favs.length}</span>
          </Link>
          <button className="icon-btn" aria-label={`Sepet (${count} ürün)`} onClick={() => openPanel("cart")}>
            <IconBag /><span className={`badge ${count ? "on" : ""}`}>{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
