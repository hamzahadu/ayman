"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductDTO, formatPrice } from "@/lib/types";
import { pickLocalized } from "@/lib/i18n";

export function WishlistDrawer() {
  const { settings, locale, tr, wishlist, wishlistOpen, setWishlistOpen, toggleWishlist, addToCart } =
    useStore();
  const [products, setProducts] = useState<ProductDTO[]>([]);

  useEffect(() => {
    if (!wishlistOpen) return;
    if (wishlist.length === 0) {
      setProducts([]);
      return;
    }
    fetch("/api/products?limit=100")
      .then((r) => r.json())
      .then((data) => {
        const all: ProductDTO[] = data.products || [];
        setProducts(all.filter((p) => wishlist.includes(p.id)));
      })
      .catch(() => setProducts([]));
  }, [wishlistOpen, wishlist]);

  const sym = settings.currencySymbol || "MAD";

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 end-0 z-50 w-full max-w-md th-bg shadow-2xl border-s th-border flex flex-col"
          >
            <div className="px-6 py-5 border-b th-border th-surface flex items-center justify-between">
              <div>
                <h2 className="font-editorial text-2xl font-medium th-text">{tr("savedMoodboard")}</h2>
                <p className="text-[11px] uppercase tracking-[0.14em] th-text-muted mt-0.5">
                  {wishlist.length} {wishlist.length <= 1 ? tr("pieceSingular") : tr("piecePlural")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                className="p-2 rounded-full th-muted th-text cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {products.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full th-muted flex items-center justify-center mb-4">
                    <Heart className="w-6 h-6 th-text-muted" />
                  </div>
                  <p className="font-editorial text-2xl th-text">{tr("noSavedYet")}</p>
                  <p className="text-sm th-text-muted mt-2 max-w-xs">{tr("noSavedDesc")}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {products.map((product) => {
                    const name = pickLocalized(locale, product.name, {
                      en: product.translations?.en?.name,
                      ar: product.translations?.ar?.name,
                    });
                    return (
                      <div key={product.id} className="flex gap-4 p-3.5 rounded-2xl th-surface border th-border">
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={() => setWishlistOpen(false)}
                          className="w-20 h-24 rounded-xl overflow-hidden th-muted shrink-0"
                        >
                          <img
                            src={product.images?.[0] || "/images/hero-living.jpg"}
                            alt={name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-[10px] uppercase tracking-[0.16em] th-accent font-semibold">
                                {product.brand}
                              </p>
                              <button
                                type="button"
                                onClick={() => toggleWishlist(product.id, name)}
                                className="th-text-muted hover:text-red-500 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <Link
                              href={`/product/${product.slug}`}
                              onClick={() => setWishlistOpen(false)}
                              className="text-sm font-medium th-text line-clamp-2 mt-0.5"
                            >
                              {name}
                            </Link>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <span className="text-sm font-semibold th-text">
                              {formatPrice(product.price, sym)}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                addToCart(product, product.variants?.[0] ?? null, 1);
                                setWishlistOpen(false);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full th-btn text-[11px] font-semibold cursor-pointer"
                            >
                              <ShoppingBag className="w-3 h-3" />
                              <span>{tr("moveToBag")}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
