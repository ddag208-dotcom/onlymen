import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, gateToken, lockEnabled, safeEqual } from "@/lib/gate";

export async function proxy(request: NextRequest) {
  if (!lockEnabled()) return NextResponse.next();

  const password = process.env.SITE_PASSWORD;
  const cookie = request.cookies.get(GATE_COOKIE)?.value;
  if (password && cookie && safeEqual(cookie, await gateToken(password))) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  const next = request.nextUrl.pathname + request.nextUrl.search;
  url.pathname = "/kilit";
  url.search = next && next !== "/" ? `?next=${encodeURIComponent(next)}` : "";
  const res = NextResponse.redirect(url);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  // Kilit sayfası, giriş isteği, statik dosyalar ve robots.txt kilit dışında
  matcher: ["/((?!kilit|api/kilit|_next/static|_next/image|favicon\\.ico|robots\\.txt|.*\\.(?:svg|png|jpg|jpeg|webp|avif|ico|woff2?)$).*)"],
};
