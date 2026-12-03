"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, Star, ArrowRight, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductVariantDTO, formatPrice } from "@/lib/types";
import { buildSingleProductWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { pickLocalized } from "@/lib/i18n";

export function QuickViewModal() {
  const { settings, locale, tr, quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariantDTO | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedVariant(quickViewProduct.variants?.[0] ?? null);
      setActiveImage(0);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const sym = settings.currencySymbol || "MAD";
  const price = selectedVariant?.price ?? quickViewProduct.price;
  const images =
    quickViewProduct.images.length > 0 ? quickViewProduct.images : ["/images/hero-living.jpg"];
  const displayName = pickLocalized(locale, quickViewProduct.name, {
    en: quickViewProduct.translations?.en?.name,
    ar: quickViewProduct.translations?.ar?.name,
  });
  const displayShort = pickLocalized(locale, quickViewProduct.shortDesc, {
    en: quickViewProduct.translations?.en?.shortDesc,
    ar: quickViewProduct.translations?.ar?.shortDesc,
  });

  const whatsappUrl = buildSingleProductWhatsAppUrl(
    displayName,
    selectedVariant?.sku || quickViewProduct.sku,
    price,
    selectedVariant?.name,
    settings,
    locale
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setQuickViewProduct(null)}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl th-bg rounded-3xl overflow-hidden shadow-2xl border th-border grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 end-4 z-10 w-10 h-10 rounded-full th-surface th-text flex items-center justify-center shadow-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="md:col-span-6 th-muted p-4 flex flex-col gap-3">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden th-surface">
              <img src={images[activeImage] || images[0]} alt={displayName} className="w-full h-full object-cover" />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 cursor-pointer ${
                      activeImage === i ? "border-[var(--theme-accent)]" : "border-transparent opacity-70"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] uppercase tracking-[0.2em] th-accent font-semibold">
                  {quickViewProduct.brand}
                </span>
                <span className="inline-flex items-center gap-1 text-xs th-text-muted">
                  <Star className="w-3.5 h-3.5 fill-current th-accent" />
                  {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount} {tr("reviewsLabel")})
                </span>
              </div>

              <h3 className="font-editorial text-3xl th-text font-medium leading-tight">
                {displayName}
              </h3>

              <div className="flex items-baseline gap-3 mt-3">
                <span className="text-2xl font-semibold th-text">{formatPrice(price, sym)}</span>
                {quickViewProduct.compareAtPrice && quickViewProduct.compareAtPrice > price && (
                  <span className="text-sm th-text-muted line-through">
                    {formatPrice(quickViewProduct.compareAtPrice, sym)}
                  </span>
                )}
              </div>

              <p className="text-sm th-text-muted leading-relaxed mt-4">{displayShort}</p>

              {quickViewProduct.variants && quickViewProduct.variants.length > 0 && (
                <div className="mt-5">
                  <p className="text-[11px] uppercase tracking-[0.14em] th-text-muted font-semibold mb-2.5">
                    {tr("selectedFinish")}: <span className="th-text">{selectedVariant?.name}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.variants.map((v) => {
                      const active = selectedVariant?.id === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVariant(v)}
                          className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium cursor-pointer ${
                            active ? "th-btn border-transparent" : "th-surface th-text th-border"
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: v.finishHex }}
                          />
                          <span>{v.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2.5 mt-7">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, selectedVariant, 1);
                  setQuickViewProduct(null);
                }}
                className="w-full py-3.5 px-6 rounded-full th-btn text-xs uppercase tracking-[0.14em] font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{tr("addToBag")}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-[#1F8E54] hover:bg-[#156E3F] text-white text-xs uppercase tracking-[0.14em] font-semibold flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{tr("orderOnWhatsapp")}</span>
              </a>

              <div className="flex items-center justify-between pt-2 text-xs th-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 th-accent" />
                  {selectedVariant?.sku || quickViewProduct.sku}
                </span>
                <Link
                  href={`/product/${quickViewProduct.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="inline-flex items-center gap-1 font-medium th-text"
                >
                  <span>{tr("fullSpecs")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
