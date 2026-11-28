import type { GarmentType } from "@/lib/catalog";

/**
 * Geçici ürün çizimi. Gerçek ürün fotoğrafları (Supabase Storage + next/image)
 * eklendiğinde ProductCard bu bileşen yerine fotoğrafı gösterecek.
 * Not: SVG içeriği yalnızca bu dosyadaki sabit şekillerden ve katalog renklerinden üretilir;
 * kullanıcı girdisi içermez.
 */
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, v));
  const r = c((n >> 16) + amt), g = c(((n >> 8) & 255) + amt), b = c((n & 255) + amt);
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function shapes(type: string, c: string): string {
  const d = shade(c, -26), l = shade(c, 18), s = 'stroke="rgba(0,0,0,.16)" stroke-width="1.2"';
  const longBody =
    "M70 40 L50 47 Q38 60 32 92 L24 188 L42 191 L56 112 L58 200 L142 200 L144 112 L158 191 L176 188 L168 92 Q162 60 150 47 L130 40 Q100 58 70 40Z";
  const g: Record<string, string> = {
    tee: `<path d="M70 40 L52 46 L24 72 L40 98 L58 88 L58 202 L142 202 L142 88 L160 98 L176 72 L148 46 L130 40 Q100 60 70 40Z" fill="${c}" ${s}/><path d="M70 40 Q100 60 130 40 Q100 52 70 40Z" fill="${d}"/>`,
    over: `<path d="M64 40 L42 48 L12 92 L36 112 L52 98 L50 208 L150 208 L148 98 L164 112 L188 92 L158 48 L136 40 Q100 62 64 40Z" fill="${c}" ${s}/><path d="M64 40 Q100 62 136 40 Q100 54 64 40Z" fill="${d}"/>`,
    sweat: `<path d="${longBody}" fill="${c}" ${s}/><path d="M70 40 Q100 58 130 40 Q100 50 70 40Z" fill="${d}"/><rect x="58" y="188" width="84" height="12" fill="${d}" opacity=".55"/><path d="M24 182 L42 185 M158 185 L176 182" stroke="${d}" stroke-width="7"/>`,
    hoodie: `<path d="${longBody}" fill="${c}" ${s}/><path d="M68 44 Q62 10 100 6 Q138 10 132 44 Q100 66 68 44Z" fill="${d}"/><path d="M78 44 Q76 20 100 18 Q124 20 122 44 Q100 58 78 44Z" fill="${shade(c, -48)}"/><path d="M92 58 L90 92 M108 58 L110 92" stroke="${l}" stroke-width="2"/><path d="M70 140 L130 140 L140 176 L60 176Z" fill="${d}" opacity=".45"/><rect x="58" y="188" width="84" height="12" fill="${d}" opacity=".55"/>`,
    shirt: `<path d="M72 38 L52 46 Q40 60 34 92 L28 190 L44 192 L58 112 L60 204 L140 204 L142 112 L156 192 L172 190 L166 92 Q160 60 148 46 L128 38 L100 52Z" fill="${c}" ${s}/><path d="M72 38 L100 52 L88 66Z M128 38 L100 52 L112 66Z" fill="${l}" stroke="rgba(0,0,0,.18)"/><path d="M100 52 L100 204" stroke="rgba(0,0,0,.18)"/>${[76, 100, 124, 148, 172].map((y) => `<circle cx="104" cy="${y}" r="1.8" fill="rgba(0,0,0,.35)"/>`).join("")}<rect x="66" y="88" width="20" height="22" fill="none" stroke="rgba(0,0,0,.15)"/>`,
    pants: `<path d="M62 22 L138 22 L148 218 L110 218 L100 82 L90 218 L52 218Z" fill="${c}" ${s}/><rect x="62" y="22" width="76" height="11" fill="${d}"/><path d="M100 33 L100 70" stroke="rgba(0,0,0,.2)"/><path d="M72 36 Q78 52 68 60 M128 36 Q122 52 132 60" stroke="rgba(0,0,0,.18)" fill="none"/>`,
    jeans: `<path d="M62 22 L138 22 L148 218 L110 218 L100 82 L90 218 L52 218Z" fill="${c}" ${s}/><rect x="62" y="22" width="76" height="11" fill="${d}"/><path d="M100 33 L100 72" stroke="#c99a52" stroke-dasharray="3 3"/><path d="M70 36 Q82 52 66 62 M130 36 Q118 52 134 62" stroke="#c99a52" stroke-dasharray="3 3" fill="none"/><path d="M58 210 L92 210 M108 210 L146 210" stroke="#c99a52" stroke-dasharray="3 3"/><circle cx="100" cy="27" r="2.4" fill="#b8925a"/>`,
    jacket: `<path d="${longBody}" fill="${c}" ${s}/><path d="M70 40 L100 120 L130 40" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.4"/><path d="M70 40 L84 92 L94 100 L100 120 L88 70Z M130 40 L116 92 L106 100 L100 120 L112 70Z" fill="${d}"/><path d="M100 120 L100 200" stroke="rgba(0,0,0,.22)"/><circle cx="104" cy="146" r="2.4" fill="rgba(0,0,0,.4)"/><path d="M66 160 L86 160 M114 160 L134 160" stroke="rgba(0,0,0,.25)"/>`,
    coat: `<path d="M68 40 L48 48 Q36 62 30 96 L22 206 L42 208 L56 118 L56 222 L144 222 L144 118 L158 208 L178 206 L170 96 Q164 62 152 48 L132 40 Q100 56 68 40Z" fill="${c}" ${s}/><path d="M68 40 L100 112 L132 40 L120 38 L100 84 L80 38Z" fill="${d}"/><path d="M100 112 L100 222" stroke="rgba(0,0,0,.25)"/><path d="M100 112 L112 222" stroke="rgba(0,0,0,.12)"/>${[134, 164, 194].map((y) => `<circle cx="92" cy="${y}" r="2.6" fill="rgba(0,0,0,.4)"/><circle cx="110" cy="${y}" r="2.6" fill="rgba(0,0,0,.4)"/>`).join("")}<path d="M62 174 L84 170 M116 170 L138 174" stroke="rgba(0,0,0,.25)"/>`,
    puffer: `<path d="M68 34 L48 46 Q34 60 28 96 L22 192 L44 196 L56 120 L56 204 L144 204 L144 120 L156 196 L178 192 L172 96 Q166 60 152 46 L132 34 Q100 44 68 34Z" fill="${c}" ${s}/><rect x="74" y="22" width="52" height="22" rx="6" fill="${d}"/>${[70, 98, 126, 154, 182].map((y) => `<path d="M56 ${y} Q100 ${y + 6} 144 ${y}" stroke="rgba(0,0,0,.2)" fill="none"/>`).join("")}<path d="M100 40 L100 204" stroke="rgba(0,0,0,.3)" stroke-width="1.4"/>`,
    shorts: `<path d="M58 70 L142 70 L152 168 L108 168 L100 116 L92 168 L48 168Z" fill="${c}" ${s}/><rect x="58" y="70" width="84" height="11" fill="${d}"/><path d="M100 81 L100 108" stroke="rgba(0,0,0,.2)"/>`,
    beanie: `<path d="M52 150 Q50 70 100 66 Q150 70 148 150Z" fill="${c}" ${s}/><rect x="48" y="138" width="104" height="34" rx="4" fill="${d}"/>${[60, 72, 84, 96, 108, 120, 132, 144].map((x) => `<path d="M${x} 140 L${x} 170" stroke="rgba(0,0,0,.12)"/>`).join("")}`,
    cap: `<path d="M50 140 Q48 82 100 78 Q152 82 150 140Z" fill="${c}" ${s}/><path d="M50 138 Q100 150 150 138 Q178 146 176 160 Q120 166 54 150Z" fill="${d}"/><circle cx="100" cy="80" r="4" fill="${d}"/><path d="M100 80 L100 140" stroke="rgba(0,0,0,.14)"/><path d="M86 108 L114 108" stroke="${l}" stroke-width="3"/>`,
    belt: `<path d="M20 112 L150 112 L150 132 L20 132Z" fill="${c}" ${s}/><rect x="146" y="102" width="36" height="40" rx="3" fill="none" stroke="#b8925a" stroke-width="5"/><path d="M150 122 L176 122" stroke="#b8925a" stroke-width="3"/>${[50, 66, 82].map((x) => `<circle cx="${x}" cy="122" r="2.4" fill="rgba(0,0,0,.35)"/>`).join("")}`,
  };
  return g[type] ?? g.tee;
}

export default function GarmentArt({
  type,
  color,
  name = "",
  decorative = false,
}: {
  type: GarmentType;
  color: string;
  name?: string;
  decorative?: boolean;
}) {
  let t: string = type;
  if (type === "coat" && /Şişme/.test(name)) t = "puffer";
  if (type === "acc") t = /Bere/.test(name) ? "beanie" : /Kemer/.test(name) ? "belt" : "cap";
  const inner = `<ellipse cx="100" cy="226" rx="62" ry="6" fill="rgba(0,0,0,.08)"/>${shapes(t, color)}`;
  return (
    <svg
      viewBox="0 0 200 240"
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : `${name} çizimi`}
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}
