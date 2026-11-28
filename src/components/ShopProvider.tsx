"use client";

/**
 * DEMO sepet + favoriler + arayüz durumu.
 * Sepet şu an yalnızca ziyaretçinin tarayıcısında (localStorage) tutulur.
 * 3. ve 6. aşamada: sepet sunucuda doğrulanacak, fiyat/stok sunucudan okunacak,
 * sipariş ve ödeme Supabase + iyzico/PayTR ile yapılacak.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { productById, variantStock } from "@/lib/shop";

export type CartLine = { id: number; size: string; color: string; qty: number };
export type Panel = "cart" | "menu" | "search" | "filters" | null;

type Ctx = {
  cart: CartLine[];
  favs: number[];
  panel: Panel;
  openPanel: (p: Panel) => void;
  closePanel: () => void;
  addToCart: (id: number, size: string, opts?: { silent?: boolean; color?: string }) => boolean;
  setQty: (index: number, qty: number) => void;
  removeLine: (index: number) => void;
  toggleFav: (id: number) => void;
  toast: { msg: string; cta: boolean; key: number } | null;
  showToast: (msg: string, cta?: boolean) => void;
};

const ShopCtx = createContext<Ctx | null>(null);
const KEY = "onlymen_demo_v1";

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favs, setFavs] = useState<number[]>([]);
  const [panel, setPanel] = useState<Panel>(null);
  const [toast, setToast] = useState<Ctx["toast"]>(null);
  const loaded = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) ?? "null");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- tarayıcı deposundan ilk yükleme
      if (s?.cart) setCart(s.cart);
      if (s?.favs) setFavs(s.favs);
    } catch {}
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ cart, favs }));
    } catch {}
  }, [cart, favs]);

  useEffect(() => {
    document.body.style.overflow = panel && panel !== "search" ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel]);

  const showToast = useCallback((msg: string, cta = false) => {
    setToast({ msg, cta, key: Date.now() });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const addToCart = useCallback(
    (id: number, size: string, opts?: { silent?: boolean; color?: string }) => {
      const p = productById(id);
      if (!p) return false;
      // Renk verilmediyse (hızlı ekle) o bedende stoğu olan ilk renk seçilir
      const color = opts?.color ?? p.colors.find((c) => variantStock(p, c, size) > 0) ?? p.colors[0];
      const available = variantStock(p, color, size);
      const existing = cart.find((l) => l.id === id && l.size === size && l.color === color);
      if ((existing?.qty ?? 0) + 1 > available) {
        if (!opts?.silent) showToast(`${p.name} — ${color} / ${size} için stok yetersiz`);
        return false;
      }
      setCart((c) => {
        const i = c.findIndex((l) => l.id === id && l.size === size && l.color === color);
        if (i >= 0) return c.map((l, j) => (j === i ? { ...l, qty: l.qty + 1 } : l));
        return [...c, { id, size, color, qty: 1 }];
      });
      if (!opts?.silent) showToast(`Sepete eklendi: ${p.name} · ${color} · ${size === "Std" ? "Standart" : size}`, true);
      return true;
    },
    [cart, showToast],
  );

  const setQty = useCallback(
    (index: number, qty: number) => {
      const line = cart[index];
      const p = line && productById(line.id);
      if (!line || !p) return;
      if (qty > variantStock(p, line.color, line.size)) {
        showToast("Bu beden için stok sınırına ulaşıldı");
        return;
      }
      setCart((c) => (qty < 1 ? c.filter((_, i) => i !== index) : c.map((l, i) => (i === index ? { ...l, qty } : l))));
    },
    [cart, showToast],
  );

  const removeLine = useCallback((index: number) => setCart((c) => c.filter((_, i) => i !== index)), []);

  const toggleFav = useCallback(
    (id: number) => {
      const on = !favs.includes(id);
      setFavs((f) => (on ? [...f, id] : f.filter((x) => x !== id)));
      showToast(on ? "Favorilere eklendi" : "Favorilerden çıkarıldı");
    },
    [favs, showToast],
  );

  const value = useMemo<Ctx>(
    () => ({
      cart, favs, panel, toast, showToast, addToCart, setQty, removeLine, toggleFav,
      openPanel: setPanel,
      closePanel: () => setPanel(null),
    }),
    [cart, favs, panel, toast, showToast, addToCart, setQty, removeLine, toggleFav],
  );

  return <ShopCtx.Provider value={value}>{children}</ShopCtx.Provider>;
}

export function useShop() {
  const c = useContext(ShopCtx);
  if (!c) throw new Error("useShop, ShopProvider içinde kullanılmalı");
  return c;
}
