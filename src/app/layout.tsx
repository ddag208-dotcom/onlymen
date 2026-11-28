import type { Metadata, Viewport } from "next";
// Yazı tipleri sunucumuzdan servis edilir (Google Fonts çağrısı yok → hızlı ve KVKK dostu)
import "@fontsource-variable/manrope";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "./globals.css";
import Header from "@/components/Header";
import Overlays from "@/components/Overlays";
import { ShopProvider } from "@/components/ShopProvider";
import { Announcement, Footer } from "@/components/HomeSections";
import { getCategories } from "@/lib/data";
import { STORE } from "@/lib/shop";

export const metadata: Metadata = {
  metadataBase: new URL(STORE.siteUrl),
  title: { default: "ONLY MEN — Premium Erkek Giyim", template: "%s — ONLY MEN" },
  description: "Minimal, dayanıklı ve iyi kesimli erkek giyim. Tüm siparişlerde ücretsiz kargo, peşin fiyatına 3 taksit.",
  openGraph: { siteName: "ONLY MEN", locale: "tr_TR", type: "website" },
  // Geliştirme sürümü: arama motorları dizine eklemesin. Canlıya geçerken NEXT_PUBLIC_ALLOW_INDEXING=true yapılacak.
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f8f5f0" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const categories = await getCategories();
  return (
    <html lang="tr">
      <body>
        <ShopProvider>
          <a className="sr-only" href="#main">İçeriğe geç</a>
          <Announcement />
          <Header />
          <main id="main">{children}</main>
          <Footer categories={categories} />
          <Overlays />
        </ShopProvider>
      </body>
    </html>
  );
}
