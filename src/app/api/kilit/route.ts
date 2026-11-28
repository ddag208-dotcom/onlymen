import { NextResponse, type NextRequest } from "next/server";
import { GATE_COOKIE, gateToken, safeEqual, safeNext } from "@/lib/gate";

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const given = String(form.get("password") ?? "");
  const next = safeNext(String(form.get("next") ?? "/"));
  const password = process.env.SITE_PASSWORD;

  if (!password || !safeEqual(await gateToken(given), await gateToken(password))) {
    // Deneme hızını yavaşlat
    await new Promise((r) => setTimeout(r, 800));
    const back = new URL("/kilit", request.url);
    back.searchParams.set("hata", "1");
    if (next !== "/") back.searchParams.set("next", next);
    return NextResponse.redirect(back, 303);
  }

  const res = NextResponse.redirect(new URL(next, request.url), 303);
  res.cookies.set(GATE_COOKIE, await gateToken(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 gün
  });
  return res;
}
