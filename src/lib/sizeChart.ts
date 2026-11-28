import type { Category } from "./catalog";

/**
 * Beden tablosu (cm). ÖRNEK ölçülerdir — üretici kalıp ölçüleriyle güncellenmelidir.
 * 5. aşamada yönetim panelinden kategori bazında düzenlenebilir olacak.
 */
export type SizeChart = { note: string; columns: string[]; rows: (string | number)[][] };

const UST: SizeChart = {
  note: "Ölçüler ürünün düz zeminde ölçülmüş hâlidir. Göğüs: koltuk altından koltuk altına × 2.",
  columns: ["Beden", "Göğüs", "Boy", "Kol boyu", "Omuz"],
  rows: [
    ["XS", 96, 68, 60, 42],
    ["S", 102, 70, 62, 44],
    ["M", 108, 72, 63, 46],
    ["L", 114, 74, 64, 48],
    ["XL", 120, 76, 65, 50],
    ["XXL", 126, 78, 66, 52],
  ],
};
const OVERSIZE: SizeChart = {
  ...UST,
  note: "Oversize kalıptır; tam oturum için bir beden küçük seçebilirsin.",
  rows: UST.rows.map(([s, g, b, k, o]) => [s, Number(g) + 10, Number(b) + 2, Number(k) - 4, Number(o) + 6]),
};
const ALT: SizeChart = {
  note: "Bel ve basen ölçüleri vücut ölçüsüdür.",
  columns: ["Beden", "Bel", "Basen", "İç boy", "Paça"],
  rows: [
    ["XS", 74, 92, 78, 16],
    ["S", 78, 96, 79, 17],
    ["M", 82, 100, 80, 17.5],
    ["L", 88, 106, 81, 18],
    ["XL", 94, 112, 82, 18.5],
    ["XXL", 100, 118, 82, 19],
  ],
};

export function sizeChartFor(c: Category): SizeChart | null {
  if (c.group === "aksesuar") return null;
  if (c.group === "alt") return ALT;
  if (c.slug === "oversize-tisort" || c.slug === "hoodie") return OVERSIZE;
  return UST;
}
