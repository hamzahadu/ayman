"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductDTO, formatPrice } from "@/lib/types";
import { pickLocalized } from "@/lib/i18n";

export function SearchModal() {
  const { settings, locale, tr, searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(false);

  const trending =
    locale === "ar"
      ? ["أرلو", "أريكة", "ترافرتين", "مرآة", "ثريا", "صنبور"]
      : locale === "en"
        ? ["Arlo", "Verona", "Travertine", "Brass Mirror", "Chandelier", "Faucet"]
        : ["Arlo", "Bouclé", "Travertin", "Miroir", "Lustre", "Mitigeur"];

  useEffect(() => {
    if (!searchOpen) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const url = query.trim()
          ? `/api/products?q=${encodeURIComponent(query.trim())}&limit=8`
          : `/api/products?featured=true&limit=6`;
        const res = await fetch(url);
        const data = await res.json();
        setResults(data.products || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [query, searchOpen]);

  const sym = settings.currencySymbol || "MAD";

  return (
    <AnimatePresence>
      {searchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 top-8 sm:top-16 z-50 max-w-3xl mx-auto th-bg rounded-3xl shadow-2xl border th-border overflow-hidden max-h-[82vh] flex flex-col"
          >
            <div className="flex items-center gap-3 px-6 py-4 th-surface border-b th-border">
              <Search className="w-5 h-5 th-accent shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tr("searchPlaceholder")}
                className="flex-1 bg-transparent text-base th-text focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs th-text-muted px-2 py-1 cursor-pointer"
                >
                  {tr("clear")}
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2 rounded-full th-muted th-text cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-3 th-muted border-b th-border flex items-center gap-2 overflow-x-auto">
              <span className="text-[10px] uppercase tracking-[0.16em] th-text-muted font-semibold shrink-0 flex items-center gap-1">
                <Sparkles className="w-3 h-3 th-accent" /> {tr("trending")}
              </span>
              {trending.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-3 py-1 rounded-full th-surface border th-border text-xs th-text shrink-0 cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[11px] uppercase tracking-[0.16em] th-text-muted font-semibold">
                  {query.trim() ? `« ${query} »` : tr("newAndFeatured")}
                </p>
                <Link
                  href={query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop"}
                  onClick={() => setSearchOpen(false)}
                  className="text-xs font-medium th-accent flex items-center gap-1"
                >
                  <span>{tr("browseFullCatalog")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="h-24 rounded-2xl animate-shimmer" />
                  ))}
                </div>
              ) : results.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-editorial text-2xl th-text">
                    {tr("noMatchFor")} « {query} »
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {results.map((product) => {
                    const name = pickLocalized(locale, product.name, {
                      en: product.translations?.en?.name,
                      ar: product.translations?.ar?.name,
                    });
                    return (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-4 p-3 rounded-2xl th-surface border th-border hover:opacity-90 transition-all"
                      >
                        <div className="w-16 h-20 rounded-xl overflow-hidden th-muted shrink-0">
                          <img
                            src={product.images?.[0] || "/images/hero-living.jpg"}
                            alt={name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] uppercase tracking-[0.16em] th-accent font-semibold">
                            {product.brand}
                          </p>
                          <p className="text-sm font-medium th-text truncate mt-0.5">{name}</p>
                          <p className="text-xs th-text-muted mt-1 font-semibold">
                            {formatPrice(product.price, sym)}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
