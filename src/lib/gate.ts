/**
 * Basit site kilidi (geliştirme sürümünü yabancı gözlerden saklamak için).
 * Bu bir üyelik sistemi DEĞİLDİR; gerçek kullanıcı girişi 4. aşamada Supabase Auth ile gelir.
 *
 * Ayarlar (Vercel → Settings → Environment Variables):
 *   SITE_PASSWORD  = siteyi açacak şifre (zorunlu, kilit açıkken)
 *   SITE_LOCK      = "off" yazılırsa kilit tamamen kapanır (canlı satışa geçerken)
 */
export const GATE_COOKIE = "om_gate";

export const lockEnabled = () => process.env.SITE_LOCK !== "off";

export async function gateToken(password: string) {
  const data = new TextEncoder().encode(`onlymen-gate-v1:${password}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Yalnızca site içi göreli yollara yönlendir (açık yönlendirme açığını önler). */
export function safeNext(v: string | null | undefined) {
  return v && v.startsWith("/") && !v.startsWith("//") && !v.startsWith("/\\") ? v : "/";
}

/** Sabit zamanlı karşılaştırma */
export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
