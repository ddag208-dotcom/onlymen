/**
 * DEMO KATALOG VERİSİ
 * -------------------
 * Bu dosyadaki ürünler, fiyatlar ve stoklar ÖRNEK veridir.
 * 4. aşamada bu veri Supabase PostgreSQL'e taşınacak ve `src/lib/data.ts`
 * içindeki fonksiyonlar veritabanından okuyacak. Arayüz kodu değişmeyecek.
 */

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;
export type Size = (typeof SIZES)[number];
export type GarmentType =
  | "tee" | "over" | "sweat" | "hoodie" | "shirt" | "pants"
  | "jeans" | "jacket" | "coat" | "shorts" | "acc";

export const COLORS: Record<string, string> = {
  Siyah: "#2a2927",
  Beyaz: "#f6f4f0",
  Antrasit: "#3b3e42",
  Krem: "#e7dcc7",
  Lacivert: "#1f2a44",
  Haki: "#6b6a4a",
  Bej: "#c9b597",
  "Gri Melanj": "#9b9a97",
  Taba: "#8a5a3b",
  İndigo: "#3d5677",
  "Açık Mavi": "#8fa8c2",
  Bordo: "#5b2026",
};

export type Category = {
  slug: string;
  name: string;
  type: GarmentType;
  description: string;
  group: "ust" | "alt" | "dis" | "aksesuar";
};

export const CATEGORIES: Category[] = [
  { slug: "tisort", name: "Tişört", type: "tee", description: "Ağır gramajlı pamuk, net kesim.", group: "ust" },
  { slug: "oversize-tisort", name: "Oversize Tişört", type: "over", description: "Düşük omuz, rahat siluet.", group: "ust" },
  { slug: "sweatshirt", name: "Sweatshirt", type: "sweat", description: "Fırçalanmış iç yüzey, ribanalı bitiş.", group: "ust" },
  { slug: "hoodie", name: "Hoodie", type: "hoodie", description: "Çift katlı kapüşon, kanguru cep.", group: "ust" },
  { slug: "gomlek", name: "Gömlek", type: "shirt", description: "Oxford, keten ve poplin.", group: "ust" },
  { slug: "pantolon", name: "Pantolon", type: "pants", description: "Chino, kumaş ve kargo.", group: "alt" },
  { slug: "jean", name: "Jean", type: "jeans", description: "Selvedge ve rahat kesim denim.", group: "alt" },
  { slug: "sort", name: "Şort", type: "shorts", description: "Keten ve pamuk şortlar.", group: "alt" },
  { slug: "ceket", name: "Ceket", type: "jacket", description: "Blazer, overshirt ve bomber.", group: "dis" },
  { slug: "mont", name: "Mont", type: "coat", description: "Kaban, şişme mont ve parka.", group: "dis" },
  { slug: "aksesuar", name: "Aksesuar", type: "acc", description: "Bere, şapka ve deri kemer.", group: "aksesuar" },
];

/** Bir ürünün renk + beden kombinasyonu (veritabanında product_variants + inventory tabloları). */
export type Variant = { color: string; size: Size; stock: number; sku: string };

export type Product = {
  id: number;
  slug: string;
  category: string;
  name: string;
  price: number; // TRY, KDV dahil
  salePrice: number | null;
  colors: string[];
  /** Beden bazında toplam stok (tüm renkler) — listeleme filtreleri için */
  stock: Record<Size, number>;
  /** Renk × beden bazında gerçek stok */
  variants: Variant[];
  description: string;
  material: string;
  care: string;
  isNew?: boolean;
  bestseller?: boolean;
  oneSize?: boolean;
};

const st = (a: number[]) =>
  Object.fromEntries(SIZES.map((s, i) => [s, a[i] ?? 0])) as Record<Size, number>;

const slugify = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u")
    .replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Raw = [string, string, number, number | null, string[], number[], Partial<Product>?];

const RAW: Raw[] = [
  ["tisort", "Heavyweight Basic Tişört", 749, null, ["Siyah", "Beyaz", "Krem"], [4, 12, 20, 18, 9, 3], { bestseller: true }],
  ["tisort", "Pima Pamuk Tişört", 899, null, ["Antrasit", "Beyaz"], [0, 6, 10, 8, 4, 0], { isNew: true }],
  ["tisort", "Ribana Yaka Slim Tişört", 649, 519, ["Lacivert", "Gri Melanj"], [2, 4, 0, 5, 2, 1]],
  ["oversize-tisort", "Oversize Logo Tişört", 949, null, ["Siyah", "Krem"], [6, 14, 22, 16, 10, 4], { bestseller: true }],
  ["oversize-tisort", "Boxy Fit Ağır Tişört", 999, null, ["Haki", "Beyaz"], [0, 3, 7, 9, 5, 2], { isNew: true }],
  ["oversize-tisort", "Garment Dye Oversize Tişört", 1049, 839, ["Antrasit", "Bej"], [0, 0, 2, 1, 0, 0]],
  ["sweatshirt", "Fırçalı Pamuk Sweatshirt", 1499, null, ["Gri Melanj", "Siyah", "Krem"], [3, 8, 14, 12, 6, 2], { bestseller: true }],
  ["sweatshirt", "Yarım Fermuarlı Sweatshirt", 1799, 1259, ["Lacivert", "Antrasit"], [0, 2, 5, 4, 1, 0]],
  ["sweatshirt", "Waffle Örgü Sweatshirt", 1649, null, ["Bej", "Haki"], [2, 4, 6, 6, 3, 1], { isNew: true }],
  ["hoodie", "Essential Kapüşonlu Sweatshirt", 1699, null, ["Siyah", "Antrasit", "Gri Melanj"], [5, 10, 18, 15, 8, 4], { bestseller: true }],
  ["hoodie", "Heavy Fleece Oversize Hoodie", 1999, null, ["Krem", "Haki"], [0, 4, 9, 7, 3, 1], { isNew: true }],
  ["hoodie", "Fermuarlı Hoodie", 1849, 1479, ["Lacivert", "Siyah"], [1, 0, 3, 2, 0, 0]],
  ["gomlek", "Oxford Button-Down Gömlek", 1299, null, ["Beyaz", "Açık Mavi"], [3, 9, 14, 11, 7, 3], { bestseller: true }],
  ["gomlek", "Keten Karışımlı Gömlek", 1449, 1014, ["Bej", "Beyaz", "Haki"], [0, 3, 5, 4, 2, 0]],
  ["gomlek", "Flanel Overshirt Gömlek", 1599, null, ["Bordo", "Antrasit"], [0, 2, 4, 6, 3, 1], { isNew: true }],
  ["pantolon", "Tapered Chino Pantolon", 1399, null, ["Bej", "Lacivert", "Siyah"], [2, 6, 12, 10, 6, 2], { bestseller: true }],
  ["pantolon", "Pileli Kumaş Pantolon", 1899, null, ["Antrasit", "Krem"], [0, 3, 6, 5, 2, 1], { isNew: true }],
  ["pantolon", "Kargo Pantolon", 1599, 1199, ["Haki", "Siyah"], [0, 0, 0, 0, 0, 0]],
  ["jean", "Straight Fit Selvedge Jean", 2199, null, ["İndigo"], [0, 4, 8, 9, 5, 2], { bestseller: true }],
  ["jean", "Relaxed Fit Açık Yıkama Jean", 1799, null, ["Açık Mavi"], [1, 3, 6, 5, 3, 1], { isNew: true }],
  ["jean", "Slim Fit Siyah Jean", 1699, 1359, ["Siyah"], [2, 5, 7, 6, 3, 0]],
  ["ceket", "Yün Karışımlı Blazer", 3999, null, ["Antrasit", "Lacivert"], [0, 2, 4, 4, 2, 1], { isNew: true }],
  ["ceket", "Süet Görünümlü Overshirt", 2799, 1959, ["Taba", "Bej"], [0, 1, 3, 2, 1, 0], { bestseller: true }],
  ["ceket", "Minimal Bomber Ceket", 2999, null, ["Siyah", "Haki"], [1, 3, 5, 4, 2, 1]],
  ["mont", "Yün Karışımlı Kaban", 5490, null, ["Antrasit", "Siyah", "Bej"], [0, 3, 6, 6, 4, 2], { isNew: true, bestseller: true }],
  ["mont", "Hafif Şişme Mont", 3799, null, ["Siyah", "Lacivert"], [2, 5, 8, 7, 4, 2], { isNew: true }],
  ["mont", "Su İtici Parka", 4299, 3439, ["Haki"], [0, 1, 2, 2, 1, 0]],
  ["sort", "Keten Şort", 899, 629, ["Bej", "Beyaz"], [1, 3, 4, 4, 2, 1]],
  ["sort", "Pamuk Chino Şort", 849, null, ["Lacivert", "Haki"], [0, 4, 6, 5, 3, 1]],
  ["aksesuar", "Merino Yün Bere", 599, null, ["Siyah", "Krem", "Gri Melanj"], [0, 0, 25, 0, 0, 0], { isNew: true, oneSize: true }],
  ["aksesuar", "Nakışlı Beyzbol Şapka", 549, null, ["Siyah", "Bej"], [0, 0, 14, 0, 0, 0], { bestseller: true, oneSize: true }],
  ["aksesuar", "Dana Derisi Kemer", 899, 719, ["Taba", "Siyah"], [0, 0, 6, 0, 0, 0], { oneSize: true }],
];

/** Demo: beden stoğunu renklere deterministik dağıtır. Gerçekte inventory tablosundan gelir. */
function splitVariants(id: number, colors: string[], stock: Record<Size, number>): Variant[] {
  const out: Variant[] = [];
  for (const size of SIZES) {
    const n = stock[size], k = colors.length;
    colors.forEach((color, ci) => {
      const qty = Math.floor(n / k) + (ci < n % k ? 1 : 0);
      out.push({ color, size, stock: qty, sku: `OM-${String(id).padStart(4, "0")}-${ci + 1}-${size}` });
    });
  }
  return out;
}

const DETAILS: Record<string, { d: string; m: string }> = {
  tisort: { d: "Günlük gardırobun temeli. Ağır gramajlı pamuk dokusu formunu korur, yıkandıkça yumuşar.", m: "%100 pamuk, 220 g/m² süprem" },
  "oversize-tisort": { d: "Düşük omuz ve geniş gövdeyle rahat, modern bir siluet. Tek başına ya da katmanlı kullanıma uygun.", m: "%100 pamuk, 240 g/m² süprem" },
  sweatshirt: { d: "İçi fırçalanmış yumuşak dokulu sweatshirt. Ribanalı yaka, manşet ve etek bitişi.", m: "%80 pamuk, %20 polyester, 3 iplik" },
  hoodie: { d: "Çift katlı kapüşon, kanguru cep ve ayarlanabilir bağcıklar. Soğuk günlerin vazgeçilmezi.", m: "%80 pamuk, %20 polyester, şardonlu 3 iplik" },
  gomlek: { d: "Zamansız kesimli gömlek. Ofiste ceketle, hafta sonu tek başına.", m: "%100 pamuk" },
  pantolon: { d: "Rahat oturan, temiz hatlı pantolon. Günlük ve şık kombinlerle uyumlu.", m: "%97 pamuk, %3 elastan" },
  jean: { d: "Sağlam dokulu denim. Zamanla sana özel bir eskime kazanır.", m: "%100 pamuk denim, 13.5 oz" },
  sort: { d: "Sıcak günler için hafif ve nefes alan şort.", m: "%55 keten, %45 pamuk" },
  ceket: { d: "Gardırobu bir üst seviyeye taşıyan ceket. Katmanlı kullanıma uygun.", m: "Yün karışımlı dış kumaş, viskon astar" },
  mont: { d: "Kış için tasarlandı: sıcak tutar, ağır görünmez.", m: "Dış: %60 yün, %40 polyester · Astar: %100 viskon" },
  aksesuar: { d: "Kombini tamamlayan detay parça.", m: "Ürüne göre: merino yün / pamuk / dana derisi" },
};

export const PRODUCTS: Product[] = RAW.map(([category, name, price, salePrice, colors, stock, flags], i) => {
  const s = st(stock);
  const det = DETAILS[category];
  return {
    id: i + 1,
    slug: slugify(name),
    category,
    name,
    price,
    salePrice,
    colors,
    stock: s,
    variants: splitVariants(i + 1, colors, s),
    description: det.d,
    material: det.m,
    care: category === "aksesuar" ? "Elde, soğuk suda yıkayın. Düz zeminde kurutun." : "30°C'de tersten yıkayın. Ağartıcı kullanmayın. Düşük ısıda ütüleyin. Kurutma makinesine atmayın.",
    ...flags,
  };
});

export const LOOKS = [
  { name: "Şehir Kombini", productIds: [25, 13, 16] },
  { name: "Rahat Hafta Sonu", productIds: [11, 1, 19] },
  { name: "Ofis Sonrası", productIds: [22, 15, 17] },
];
