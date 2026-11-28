import type { Metadata } from "next";
import { Suspense } from "react";
import { safeNext } from "@/lib/gate";

export const metadata: Metadata = { title: "Yakında", robots: { index: false, follow: false } };

async function LockForm({ searchParams }: { searchParams: PageProps<"/kilit">["searchParams"] }) {
  const sp = await searchParams;
  const next = safeNext(typeof sp.next === "string" ? sp.next : "/");
  const error = sp.hata === "1";
  const configured = Boolean(process.env.SITE_PASSWORD);
  return (
    <form method="post" action="/api/kilit" className="lock-form">
      <input type="hidden" name="next" value={next} />
      <label htmlFor="pw" className="sr-only">Şifre</label>
      <input id="pw" name="password" type="password" placeholder="Şifre" autoComplete="current-password" required autoFocus disabled={!configured} aria-invalid={error || undefined} aria-describedby={error ? "pw-err" : undefined} />
      <button type="submit" className="btn btn-dark" disabled={!configured}>Giriş</button>
      {error && <p id="pw-err" className="lock-err" role="alert">Şifre hatalı. Tekrar dene.</p>}
      {!configured && <p className="lock-err" role="alert">Site şifresi henüz tanımlanmadı (SITE_PASSWORD).</p>}
    </form>
  );
}

export default function LockPage({ searchParams }: PageProps<"/kilit">) {
  return (
    <div className="lock">
      <div className="lock-card">
        <div className="logo" style={{ fontSize: 30 }}>ONLY<small>MEN · İSTANBUL</small></div>
        <h1>Çok yakında.</h1>
        <p>Mağazamız hazırlanıyor. Önizlemeyi görmek için şifreyi gir.</p>
        <Suspense fallback={null}>
          <LockForm searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
