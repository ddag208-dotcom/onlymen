# ONLY MEN — Premium Erkek Giyim E-Ticaret

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · (sonraki aşamalarda) Supabase + iyzico/PayTR · Vercel

> **Durum: 1. aşama — geliştirme sürümü.** Ürünler, fiyatlar, stoklar ve yorumlar **örnek veridir**.
> Sepet yalnızca ziyaretçinin tarayıcısında tutulur, **ödeme alınmaz**. Site arama motorlarına kapalıdır.

## Bu aşamada hazır olanlar
| Özellik | Durum |
|---|---|
| Ana sayfa (duyuru bandı, hero, çok satanlar, kategoriler, kampanya, yeni gelenler, kombinler, yorumlar, bülten, footer) | ✅ |
| Açılır (dropdown) menü + mobil akordeon menü | ✅ |
| Kategori / koleksiyon / yeni gelenler / çok satanlar / indirim / favoriler / arama sayfaları | ✅ |
| Fiyat, beden, renk, stok, indirim filtreleri ve sıralama | ✅ |
| Ücretsiz kargo + "peşin fiyatına 3 taksit" gösterimi | ✅ (gösterim) |
| SEO: sayfa başlık/açıklamaları, sitemap.xml, robots.txt | ✅ |
| Sepet çekmecesi, adet değiştirme, stok sınırı | 🟡 Demo (tarayıcıda) |
| Bülten aboneliği | 🟡 Demo (kaydetmiyor) |
| Ürün detay sayfası, beden tablosu, fotoğraf yakınlaştırma | ⏳ 2. aşama |
| Sunucu tarafı sepet doğrulama, kupon | ⏳ 3. aşama |
| Supabase veritabanı, üyelik, adresler, sipariş geçmişi | ⏳ 4. aşama |
| /admin yönetim paneli | ⏳ 5. aşama |
| Sipariş + iyzico/PayTR ödeme (taksit dahil), webhook doğrulama | ⏳ 6. aşama |
| Testler ve güvenlik kontrolleri | ⏳ 7. aşama |

## Klasör yapısı
```
src/
  app/                    Sayfalar (her klasör bir URL)
    page.tsx              Ana sayfa
    koleksiyon/           /koleksiyon
    kategori/[slug]/      /kategori/hoodie, /kategori/jean ...
    yeni-gelenler/ cok-satanlar/ indirim/ favoriler/ arama/
    sitemap.ts robots.ts  SEO dosyaları
    globals.css           Tasarım (renkler, yazı tipleri, tüm bileşen stilleri)
  components/             Header, ürün kartı, filtreler, sepet, bölümler
  lib/
    catalog.ts            ÖRNEK ürün ve kategori verisi
    data.ts               Veri erişimi — 4. aşamada Supabase'e bağlanacak
    shop.ts               Mağaza ayarları (kargo, taksit), fiyat yardımcıları
```

## Bilgisayarında çalıştırma
1. [Node.js](https://nodejs.org) 20 veya üstünü kur (LTS sürümü).
2. Bu klasörde bir terminal aç:
   ```bash
   npm install
   npm run dev
   ```
3. Tarayıcıda http://localhost:3000 adresini aç.

## Vercel'de yayınlama
1. Kodu GitHub'daki deponuza yükleyin.
2. [vercel.com](https://vercel.com) → **Add New… → Project** → GitHub deposunu seçin → **Deploy**.
   (Framework otomatik olarak Next.js algılanır, ayar değiştirmeye gerek yok.)
3. **Settings → Environment Variables** bölümüne `.env.example` dosyasındaki
   `NEXT_PUBLIC_SITE_URL` değerini ekleyin. `NEXT_PUBLIC_ALLOW_INDEXING` değerini gerçek satış başlayana kadar `false` bırakın.
4. **Settings → Domains** bölümünden alan adınızı bağlayın.

## Güvenlik notları
- Gizli anahtarlar (Supabase service role, iyzico secret) **asla** `NEXT_PUBLIC_` ile başlamaz ve koda yazılmaz; yalnızca Vercel ortam değişkenlerine girilir.
- Fiyat ve stok, ödeme öncesinde **sunucuda** yeniden hesaplanacak; tarayıcıdan gelen fiyata güvenilmeyecek (3. ve 6. aşama).
- Sipariş yalnızca ödeme sağlayıcısının imzalı bildirimi (webhook) doğrulandıktan sonra "ödendi" olarak işaretlenecek.
