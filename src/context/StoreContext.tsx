"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import { CartItem, CategoryDTO, ProductDTO, ProductVariantDTO, SiteSettingsDTO } from "@/lib/types";
import { DictKey, Locale, isRTL, t } from "@/lib/i18n";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Info } from "lucide-react";

interface ToastMessage {
  id: string;
  text: string;
  type: "success" | "info";
}

interface StoreContextValue {
  settings: SiteSettingsDTO;
  categories: CategoryDTO[];
  locale: Locale;
  rtl: boolean;
  setLocale: (locale: Locale) => void;
  tr: (key: DictKey, vars?: Record<string, string | number>) => string;
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  wishlistOpen: boolean;
  searchOpen: boolean;
  tradeModalOpen: boolean;
  quickViewProduct: ProductDTO | null;
  itemCount: number;
  subtotal: number;
  savings: number;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setTradeModalOpen: (open: boolean) => void;
  setQuickViewProduct: (product: ProductDTO | null) => void;
  addToCart: (product: ProductDTO, variant?: ProductVariantDTO | null, quantity?: number) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
  showToast: (text: string, type?: "success" | "info") => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "epic_cart_v1";
const WISHLIST_STORAGE_KEY = "epic_wishlist_v1";
const LOCALE_STORAGE_KEY = "epic_locale_v1";

export function StoreProvider({
  children,
  initialSettings,
  initialCategories,
}: {
  children: React.ReactNode;
  initialSettings: SiteSettingsDTO;
  initialCategories: CategoryDTO[];
}) {
  const [settings] = useState<SiteSettingsDTO>(initialSettings);
  const [categories] = useState<CategoryDTO[]>(initialCategories);
  const [locale, setLocaleState] = useState<Locale>(initialSettings.defaultLanguage || "fr");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [tradeModalOpen, setTradeModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductDTO | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const applyLocaleToDocument = useCallback((next: Locale) => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
      document.documentElement.dir = isRTL(next) ? "rtl" : "ltr";
    }
  }, []);

  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
      if (savedLocale === "fr" || savedLocale === "ar" || savedLocale === "en") {
        setLocaleState(savedLocale);
        applyLocaleToDocument(savedLocale);
      } else {
        applyLocaleToDocument(initialSettings.defaultLanguage || "fr");
      }

      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        const parsedW = JSON.parse(savedWishlist);
        if (Array.isArray(parsedW)) setWishlist(parsedW);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, [applyLocaleToDocument, initialSettings.defaultLanguage]);

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      applyLocaleToDocument(next);
      try {
        localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // ignore
      }
    },
    [applyLocaleToDocument]
  );

  const tr = useCallback(
    (key: DictKey, vars?: Record<string, string | number>) => t(locale, key, vars),
    [locale]
  );

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setQuickViewProduct(null);
        setCartOpen(false);
        setWishlistOpen(false);
        setTradeModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = useCallback((text: string, type: "success" | "info" = "success") => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (product: ProductDTO, variant?: ProductVariantDTO | null, quantity = 1) => {
      const selectedVariant = variant ?? product.variants?.[0] ?? null;
      const key = `${product.id}::${selectedVariant?.id || "default"}`;
      const unitPrice = selectedVariant?.price ?? product.price;
      const image = selectedVariant?.image || product.images?.[0] || "/images/hero-living.jpg";
      const localizedName =
        locale === "ar"
          ? product.translations?.ar?.name || product.name
          : locale === "en"
            ? product.translations?.en?.name || product.name
            : product.name;

      setCart((prev) => {
        const existingIndex = prev.findIndex((i) => i.key === key);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: localizedName,
            brand: product.brand,
            sku: selectedVariant?.sku || product.sku,
            image,
            price: unitPrice,
            compareAtPrice: product.compareAtPrice,
            variantId: selectedVariant?.id,
            variantName: selectedVariant?.name,
            finishHex: selectedVariant?.finishHex,
            quantity,
          },
        ];
      });

      showToast(t(locale, "toastAddedBag", { name: localizedName }));
      setCartOpen(true);
    },
    [locale, showToast]
  );

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) => prev.map((item) => (item.key === key ? { ...item, quantity } : item)));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(t(locale, "toastRemovedFav"), "info");
          return prev.filter((id) => id !== productId);
        }
        showToast(t(locale, "toastAddedFav"));
        return [...prev, productId];
      });
    },
    [locale, showToast]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const itemCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );
  const savings = useMemo(
    () =>
      cart.reduce((sum, item) => {
        if (item.compareAtPrice && item.compareAtPrice > item.price) {
          return sum + (item.compareAtPrice - item.price) * item.quantity;
        }
        return sum;
      }, 0),
    [cart]
  );

  const value: StoreContextValue = {
    settings,
    categories,
    locale,
    rtl: isRTL(locale),
    setLocale,
    tr,
    cart,
    wishlist,
    cartOpen,
    wishlistOpen,
    searchOpen,
    tradeModalOpen,
    quickViewProduct,
    itemCount,
    subtotal,
    savings,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
    setTradeModalOpen,
    setQuickViewProduct,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
    showToast,
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div className="fixed bottom-5 right-5 z-[90] flex flex-col gap-2 pointer-events-none max-w-sm w-[calc(100vw-2.5rem)]">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-auto flex items-center gap-3 th-footer px-4 py-3.5 rounded-xl shadow-2xl border border-white/15"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--theme-accent)]/25 text-[var(--theme-accent)]">
                {toast.type === "success" ? <Check className="w-3.5 h-3.5" /> : <Info className="w-3.5 h-3.5" />}
              </span>
              <p className="text-xs sm:text-sm font-medium leading-snug">{toast.text}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
