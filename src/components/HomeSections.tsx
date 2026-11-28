import Link from "next/link";
import type { Category, Product } from "@/lib/catalog";
import GarmentArt from "./GarmentArt";
import ProductCard from "./ProductCard";

export function Announcement() {
  const items = ["Tüm siparişlerde ücretsiz kargo", "Peşin fiyatına 3 taksit", "Kış 2026 koleksiyonu yayında", "14 gün içinde ücretsiz iade"];
  return (
    <div className="announce" role="region" aria-label="Duyurular">
      <div className="announce-track">
        {[...items, ...items].map((t, i) => <span key={i} aria-hidden={i >= items.length || undefined}>{t}</span>)}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-label="Yeni sezon">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Kış 2026 Koleksiyonu</p>
          <h1>Sessiz<br />güç, <em>net</em><br />siluet.</h1>
          <p className="lead">Ağır yün kabanlar, fırçalanmış pamuk hoodie&apos;ler ve zamansız gömlekler. Az ama doğru parça; her gün, her şehirde.</p>
          <div className="hero-cta">
            <Link href="/koleksiyon" className="btn btn-dark">Koleksiyonu Keşfet <span className="arr">→</span></Link>
            <Link href="/yeni-gelenler" className="btn btn-ghost">Yeni Gelenler</Link>
          </div>
          <div className="hero-meta">
            <div><b>Ücretsiz</b>Kargo</div>
            <div><b>3 Taksit</b>Peşin fiyatına</div>
            <div><b>14 gün</b>Ücretsiz iade</div>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="arch" />
          <div className="figure"><GarmentArt type="coat" color="#4b545e" name="Kaban" decorative /></div>
          <div className="hero-tag"><b>Yün Karışımlı Kaban</b>Antrasit · 5.490 ₺</div>
          <span className="placeholder-note">Görsel yer tutucu — kampanya fotoğrafı eklenecek</span>
        </div>
      </div>
    </section>
  );
}

export function Values() {
  return (
    <ul className="wrap values" style={{ listStyle: "none" }}>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.6" /><circle cx="17" cy="17.5" r="1.6" /></svg><p><b>Ücretsiz kargo</b><span>Tüm siparişlerde</span></p></li>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4" /></svg><p><b>Kolay iade</b><span>14 gün içinde ücretsiz</span></p></li>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="1" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><p><b>Güvenli ödeme</b><span>iyzico / PayTR altyapısı</span></p></li>
      <li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18M7 15h4" /></svg><p><b>3 taksit</b><span>Peşin fiyatına</span></p></li>
    </ul>
  );
}

export function ProductSection({ id, eyebrow, title, href, products, flush }: { id: string; eyebrow: string; title: string; href: string; products: Product[]; flush?: boolean }) {
  return (
    <section className="block wrap" style={flush ? { paddingTop: 0 } : undefined} aria-labelledby={id}>
      <div className="sec-head">
        <div><p className="eyebrow">{eyebrow}</p><h2 id={id}>{title}</h2></div>
        <Link className="link-u" href={href}>Tümünü Gör</Link>
      </div>
      <div className="grid">{products.map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </section>
  );
}

const CAT_COLORS = ["#5c5e61", "#2a2927", "#e7dcc7", "#9b9a97", "#3b3e42", "#f6f4f0", "#c9b597", "#3d5677", "#1f2a44", "#6b6a4a", "#8a5a3b"];

export function CategoryGrid({ categories, counts }: { categories: Category[]; counts: Record<string, number> }) {
  const order = [categories.find((c) => c.slug === "mont")!, ...categories.filter((c) => c.slug !== "mont")];
  return (
    <section className="block wrap" style={{ paddingTop: 0 }} aria-labelledby="cat-h">
      <div className="sec-head">
        <div><p className="eyebrow">Kategoriler</p><h2 id="cat-h">Gardırobunu kur</h2></div>
        <Link className="link-u" href="/koleksiyon">Tüm Ürünler</Link>
      </div>
      <div className="cats">
        {order.map((c, i) => (
          <Link key={c.slug} href={`/kategori/${c.slug}`} className={`cat-card ${i === 0 ? "c-big" : i >= 9 ? "c-wide" : ""}`}>
            <span className="lbl">{c.name}</span>
            <div className="art"><GarmentArt type={c.type} color={CAT_COLORS[i]} name={c.slug === "aksesuar" ? "Bere" : c.name} decorative /></div>
            <span className="cnt">{counts[c.slug] ?? 0} ürün →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Campaign() {
  return (
    <section className="campaign" aria-labelledby="camp-h">
      <div className="l" aria-hidden="true"><div className="big">30<sup>%</sup></div></div>
      <div className="r">
        <p className="eyebrow">Sezon geçişi kampanyası</p>
        <h2 id="camp-h">Seçili ürünlerde %30&apos;a varan indirim.</h2>
        <p style={{ color: "var(--graphite)", maxWidth: 440 }}>Gömlek, sweatshirt ve ceketlerde sınırlı stoklarla.</p>
        <div className="code"><span>Kupon</span><b>ONLY10</b><span style={{ color: "var(--mute)", fontSize: 11 }}>· kupon sistemi 3. aşamada</span></div>
        <div><Link href="/indirim" className="btn btn-dark">İndirimleri Gör <span className="arr">→</span></Link></div>
      </div>
    </section>
  );
}

export function Reviews() {
  const items = [
    ["★★★★★", "5", "Kumaşı kalın ama ağır değil, kalıbı tam beden.", "Heavyweight Basic Tişört"],
    ["★★★★★", "5", "Kaban fotoğraftakinden daha iyi duruyor, dikişler temiz.", "Yün Karışımlı Kaban"],
    ["★★★★☆", "4", "Hoodie oversize ama sarkmıyor. Bir beden küçük alınabilir.", "Heavy Fleece Hoodie"],
  ];
  return (
    <section className="block wrap" style={{ paddingTop: 0 }} aria-labelledby="rev-h">
      <div className="sec-head">
        <div><p className="eyebrow">Müşterilerimiz ne diyor</p><h2 id="rev-h">Yorumlar <span className="demo-label">Örnek</span></h2></div>
      </div>
      <div className="reviews">
        {items.map(([stars, n, text, prod]) => (
          <article className="review" key={prod}>
            <span className="stars" aria-label={`5 üzerinden ${n}`}>{stars}</span>
            <p>“{text}”</p>
            <small>Örnek yorum · {prod}</small>
          </article>
        ))}
      </div>
      <p style={{ fontSize: 12, color: "var(--mute)", marginTop: 16 }}>
        Bu yorumlar tasarım için yazılmış örnek metinlerdir. Canlı sitede yalnızca sipariş vermiş müşterilerin doğrulanmış yorumları gösterilecek.
      </p>
    </section>
  );
}

export function Footer({ categories }: { categories: Category[] }) {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="f-grid">
          <div>
            <div className="logo" style={{ fontSize: 24 }}>ONLY<small>MEN · İSTANBUL</small></div>
            <p style={{ marginTop: 22, maxWidth: 300 }}>Minimal, dayanıklı ve iyi kesimli erkek giyim.</p>
          </div>
          <div><h4>Alışveriş</h4><ul>{categories.slice(0, 7).map((c) => <li key={c.slug}><Link href={`/kategori/${c.slug}`}>{c.name}</Link></li>)}</ul></div>
          <div><h4>Yardım</h4><ul><li>Sipariş Takibi</li><li>Kargo & Teslimat</li><li>İade & Değişim</li><li>Beden Rehberi</li><li>İletişim</li></ul></div>
          <div><h4>Kurumsal</h4><ul><li>Hakkımızda</li><li>KVKK Aydınlatma Metni</li><li>Mesafeli Satış Sözleşmesi</li><li>Çerez Politikası</li></ul></div>
        </div>
        <div className="f-bottom">
          <span>© 2026 ONLY MEN. Geliştirme sürümü — ürünler ve fiyatlar örnek veridir.</span>
          <div className="pay" aria-label="Ödeme yöntemleri (planlanan)"><span>VISA</span><span>MASTERCARD</span><span>TROY</span><span>iyzico</span></div>
        </div>
      </div>
    </footer>
  );
}
