"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  ChevronDown,
  ShoppingBag,
  Heart,
  Star,
  Truck,
  ShieldCheck,
  Sparkles,
  Plus,
  Minus,
  ZoomIn,
  X,
} from "lucide-react";
import { ProductDTO, ProductVariantDTO, formatPrice, getDiscountPercent } from "@/lib/types";
import { useStore } from "@/context/StoreContext";
import { buildSingleProductWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ProductCard } from "./ProductCard";
import { pickLocalized } from "@/lib/i18n";

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: ProductDTO;
  relatedProducts: ProductDTO[];
}) {
  const { settings, locale, tr, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariantDTO | null>(
    product.variants?.[0] ?? null
  );
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>("story");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const sym = settings.currencySymbol || "MAD";
  const images = product.images.length > 0 ? product.images : ["/images/hero-living.jpg"];
  const price = selectedVariant?.price ?? product.price;
  const discount = getDiscountPercent(price, product.compareAtPrice);
  const wishlisted = isWishlisted(product.id);
  const activeSku = selectedVariant?.sku || product.sku;

  const displayName = pickLocalized(locale, product.name, {
    en: product.translations?.en?.name,
    ar: product.translations?.ar?.name,
  });
  const displayShort = pickLocalized(locale, product.shortDesc, {
    en: product.translations?.en?.shortDesc,
    ar: product.translations?.ar?.shortDesc,
  });
  const displayDesc = pickLocalized(locale, product.description, {
    en: product.translations?.en?.description,
    ar: product.translations?.ar?.description,
  });
  const displayMaterials = pickLocalized(locale, product.materials, {
    en: product.translations?.en?.materials,
    ar: product.translations?.ar?.materials,
  });
  const displayShipping = pickLocalized(locale, product.shippingInfo, {
    en: product.translations?.en?.shippingInfo,
    ar: product.translations?.ar?.shippingInfo,
  });
  const displayWarranty = pickLocalized(locale, product.warranty, {
    en: product.translations?.en?.warranty,
    ar: product.translations?.ar?.warranty,
  });

  const whatsappDirectUrl = buildSingleProductWhatsAppUrl(
    displayName,
    activeSku,
    price,
    selectedVariant?.name,
    settings,
    locale
  );

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const accordions = [
    { id: "story", title: tr("storyTab"), content: displayDesc || displayShort },
    {
      id: "specs",
      title: tr("specsTab"),
      content: [
        displayMaterials ? `${tr("materialsLabel")}: ${displayMaterials}` : null,
        product.dimensions ? `${tr("dimensionsLabel")}: ${product.dimensions}` : null,
        `${tr("skuLabel")}: ${activeSku}`,
      ]
        .filter(Boolean)
        .join("\n"),
    },
    { id: "shipping", title: tr("shippingTab"), content: displayShipping },
    { id: "warranty", title: tr("warrantyTab"), content: displayWarranty },
  ];

  return (
    <div className="th-bg pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-6 pb-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs th-text-muted flex-wrap">
          <Link href="/" className="hover:opacity-100">
            {tr("homeBreadcrumb")}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/shop" className="hover:opacity-100">
            {tr("shopAll")}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="th-text font-medium truncate max-w-[260px]">{displayName}</span>
        </nav>
      </div>

      <section className="max-w-[1380px] mx-auto px-6 sm:px-10 py-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-7 space-y-3">
          <div className="relative aspect-[4/4.4] rounded-[12px] overflow-hidden bg-[#F6F5F2]">
            <img src={images[activeImage]} alt={displayName} className="w-full h-full object-cover" />
            {discount > 0 && (
              <span className="absolute top-4 start-4 px-3 py-1 bg-[#0B0B0B] text-white text-[10px] font-semibold uppercase tracking-[0.16em]">
                -{discount}%
              </span>
            )}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-4 end-4 w-10 h-10 rounded-full bg-white/90 text-[#0B0B0B] flex items-center justify-center shadow-md cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
              {images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square rounded-[8px] overflow-hidden border cursor-pointer transition-opacity ${
                    activeImage === idx ? "border-[#0B0B0B] opacity-100" : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[104px] space-y-6">
            <div>
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="text-xs uppercase tracking-[0.22em] th-accent font-semibold">
                  {product.brand}
                </span>
                <div className="flex items-center gap-1.5 text-xs th-text-muted">
                  <Star className="w-3.5 h-3.5 fill-current th-accent" />
                  <span className="font-semibold th-text">{product.rating.toFixed(1)}</span>
                  <span>
                    ({product.reviewCount} {tr("reviewsLabel")})
                  </span>
                </div>
              </div>

              <h1 className="font-editorial text-3xl sm:text-5xl font-normal th-text leading-[1.08]">
                {displayName}
              </h1>

              <p className="text-xs th-text-muted mt-2">
                {tr("skuLabel")}: <span className="font-mono th-text">{activeSku}</span> ·{" "}
                <span className="text-[#1F8E54] font-medium">
                  {product.stock > 0 ? tr("inStockReady", { n: product.stock }) : tr("madeToOrder")}
                </span>
              </p>
            </div>

            <div className="flex items-baseline gap-3 pb-5 border-b th-border">
              <span className="font-editorial text-4xl font-semibold th-text">
                {formatPrice(price, sym)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > price && (
                <>
                  <span className="text-lg th-text-muted line-through opacity-75">
                    {formatPrice(product.compareAtPrice, sym)}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#1F8E54]/15 text-[#1F8E54] text-xs font-semibold">
                    {tr("youSave")} {formatPrice(product.compareAtPrice - price, sym)}
                  </span>
                </>
              )}
            </div>

            <p className="text-sm th-text-muted leading-relaxed">{displayShort}</p>

            {product.variants && product.variants.length > 0 && (
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.14em] th-text-muted font-semibold">
                  {tr("selectedFinish")}: <span className="th-text">{selectedVariant?.name}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => {
                    const active = selectedVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border text-xs font-medium transition-all cursor-pointer ${
                          active ? "th-btn border-transparent shadow-md" : "th-surface th-text th-border"
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: variant.finishHex }}
                        />
                        <span>{variant.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <div className="inline-flex items-center border border-[#1A1A1A] bg-white px-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-[#0B0B0B] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-9 text-center text-xs font-semibold text-[#0B0B0B]">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2.5 text-[#0B0B0B] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product, selectedVariant, quantity)}
                  className="flex-1 py-4 px-6 bg-[#0B0B0B] text-white text-[10.5px] uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2.5 cursor-pointer hover:bg-[#222222] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{tr("addToBag")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, displayName)}
                  className={`w-13 h-13 border flex items-center justify-center cursor-pointer shrink-0 ${
                    wishlisted ? "bg-[#0B0B0B] text-white border-[#0B0B0B]" : "bg-white text-[#0B0B0B] border-[#1A1A1A]"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? "fill-current" : ""}`} />
                </button>
              </div>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 border border-[#1A1A1A] bg-[#F6F5F2] hover:bg-[#1F8E54] hover:border-[#1F8E54] hover:text-white text-[#0B0B0B] text-[10.5px] uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2.5 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{tr("orderOnWhatsapp")}</span>
              </a>
            </div>

            <div className="p-4 rounded-2xl th-muted border th-border space-y-2.5 text-xs th-text-muted">
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 th-accent shrink-0 mt-0.5" />
                <p>
                  <strong className="th-text">{tr("conciergeCheckoutNoteTitle")}</strong>{" "}
                  {tr("conciergeCheckoutNote")}
                </p>
              </div>
              <div className="flex items-center gap-4 pt-2 border-t th-border text-[11px]">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 th-accent" /> {tr("deliveryAcrossMorocco")}
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 th-accent" /> {tr("authenticWarranty")}
                </span>
              </div>
            </div>

            <div className="border-t th-border divide-y divide-[var(--theme-border)]">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? "" : acc.id)}
                      className="w-full py-4 flex items-center justify-between text-start cursor-pointer"
                    >
                      <span className="text-sm font-semibold th-text">{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 th-text-muted transition-transform ${
                          isOpen ? "rotate-180 th-accent" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm th-text-muted leading-relaxed whitespace-pre-line">
                        {acc.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-20">
          <div className="mb-10">
            <p className="text-[11px] uppercase tracking-[0.24em] th-accent font-semibold mb-2">
              {tr("curatedPairing")}
            </p>
            <h2 className="font-editorial text-4xl font-normal th-text">
              {tr("completeTheSpace")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </section>
      )}

      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-0 inset-x-0 z-30 th-surface border-t th-border shadow-xl"
          >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <img src={images[0]} alt="" className="w-11 h-11 rounded-xl object-cover shrink-0 hidden sm:block" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold th-text truncate">{displayName}</p>
                  <p className="text-xs th-text-muted truncate">
                    <strong className="th-text">{formatPrice(price, sym)}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => addToCart(product, selectedVariant, quantity)}
                className="px-6 py-2.5 rounded-full th-btn text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer shrink-0"
              >
                {tr("addToBag")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 end-6 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={images[activeImage]}
            alt={displayName}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
