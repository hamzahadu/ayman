"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { ProductDTO, ProductVariantDTO, formatPrice } from "@/lib/types";
import { useStore } from "@/context/StoreContext";
import { pickLocalized } from "@/lib/i18n";

export function ProductCard({
  product,
  index = 0,
  animKey = 0,
  compact = false,
  onOpenQuote,
}: {
  product: ProductDTO;
  index?: number;
  animKey?: number;
  compact?: boolean;
  onOpenQuote?: (selectionTitle: string) => void;
}) {
  const { settings, locale, addToCart } = useStore();
  const mediaRef = useRef<HTMLAnchorElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeRef = useRef<boolean>(false);

  const [selectedVariant, setSelectedVariant] = useState<ProductVariantDTO | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const sym = settings.currencySymbol || "MAD";

  // Gather unique images for Claris SecondaryMedia horizontal mouse-scrub carousel
  const gallery = useMemo(() => {
    const list: string[] = [];
    (product.images || []).forEach((u) => {
      if (u && !list.includes(u)) list.push(u);
    });
    (product.variants || []).forEach((v) => {
      if (v.image && !list.includes(v.image)) list.push(v.image);
    });
    return list.length > 0
      ? list.slice(0, 5)
      : [
          "https://www.clariscompany.com/cdn/shop/files/pulse-decor-square-02.webp?v=1779847171&width=1933",
        ];
  }, [product.images, product.variants]);

  const activeSlide = selectedIndex < gallery.length ? selectedIndex : 0;

  // Exact Claris SecondaryMedia mousemove zone scrubbing
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (gallery.length <= 1) return;
    if (gallery.length === 2) {
      if (selectedIndex !== 1) setSelectedIndex(1);
      return;
    }
    const el = mediaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mouseX = Math.max(0, e.clientX - rect.left);
    const width = rect.width || 1;

    if (gallery.length === 3) {
      const next = mouseX < width / 2 ? 1 : 2;
      if (selectedIndex !== next) setSelectedIndex(next);
      return;
    }

    const scrubSlides = gallery.length - 1;
    const zone = Math.min(scrubSlides, Math.floor((mouseX / width) * scrubSlides) + 1);
    if (selectedIndex !== zone) setSelectedIndex(zone);
  };

  const handleMouseLeave = () => {
    if (selectedIndex !== 0) setSelectedIndex(0);
  };

  // Native mobile touch swipe left/right to change photos on phone
  const handleTouchStart = (e: React.TouchEvent<HTMLAnchorElement>) => {
    if (gallery.length <= 1) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
    didSwipeRef.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLAnchorElement>) => {
    if (!touchStartRef.current || gallery.length <= 1) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
      didSwipeRef.current = true;
      if (dx < 0) {
        setSelectedIndex((prev) => (prev + 1) % gallery.length);
      } else {
        setSelectedIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (didSwipeRef.current) {
      e.preventDefault();
      didSwipeRef.current = false;
    }
  };

  const prices = useMemo(() => {
    const variantPrices = (product.variants || [])
      .map((v) => v.price)
      .filter((p): p is number => typeof p === "number" && p > 0);
    const all = product.price > 0 ? [product.price, ...variantPrices] : variantPrices;
    if (all.length === 0) return { min: 0, max: 0 };
    return {
      min: Math.min(...all),
      max: Math.max(...all),
    };
  }, [product.price, product.variants]);

  const isCustomQuote = product.price === 0 && prices.min === 0;
  const hasFromPrefix =
    !isCustomQuote && (prices.max > prices.min || product.shortDesc?.includes("[FROM]"));
  const displayPrice =
    selectedVariant?.price && selectedVariant.price > 0 ? selectedVariant.price : prices.min;

  const displayName = pickLocalized(locale, product.name, {
    en: product.translations?.en?.name,
    ar: product.translations?.ar?.name,
  });

  const stockState: "in" | "mto" | "quote" = useMemo(() => {
    if (isCustomQuote || product.stock === 0) return "quote";
    if (product.stock <= 3) return "mto";
    return "in";
  }, [isCustomQuote, product.stock]);

  const cardText = useMemo(() => {
    const brandName = settings.storeName || "NOOR";
    if (locale === "ar") {
      return {
        vendor: `دار ${brandName} · المغرب`,
        from: "ابتداءً من",
        customBadge: "حسب الطلب",
        getQuote: "اطلب عرض سعر",
        inStock: "متوفر في المخزون",
        mto: "تصنيع حسب الطلب",
        quote: "السعر عند الطلب",
        sizes: "المقاسات",
      };
    }
    if (locale === "en") {
      return {
        vendor: `${brandName} Morocco`,
        from: "From",
        customBadge: "Custom",
        getQuote: "Get Quote",
        inStock: "In Stock",
        mto: "Made to order",
        quote: "Quote on request",
        sizes: "Sizes",
      };
    }
    return {
      vendor: `Maison ${brandName}`,
      from: "Dès",
      customBadge: "Sur Mesure",
      getQuote: "Demander un devis",
      inStock: "En Stock",
      mto: "Sur commande",
      quote: "Devis sur demande",
      sizes: "Dimensions",
    };
  }, [locale, settings.storeName]);

  const stockLabel =
    stockState === "in"
      ? cardText.inStock
      : stockState === "mto"
        ? cardText.mto
        : cardText.quote;

  const sizeList = useMemo(() => {
    if (product.dimensions && product.dimensions.trim()) {
      return product.dimensions
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean);
    }
    if (product.variants && product.variants.length > 0) {
      return product.variants
        .map((v) => v.size || v.name)
        .filter(Boolean)
        .slice(0, 3);
    }
    return [];
  }, [product.dimensions, product.variants]);

  return (
    <motion.div
      key={`${product.id}-${animKey}`}
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.5,
        delay: Math.min((index % 4) * 0.08, 0.28),
        ease: [0.3, 1, 0.3, 1],
      }}
      className="claris-card group relative"
    >
      {/* Square 1:1 Media with Desktop Scrub + Mobile Touch Swipe & Tap Controls */}
      <div className="claris-card-media">
        <Link
          ref={mediaRef}
          href={`/product/${product.slug}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={handleLinkClick}
          className="block w-full h-full relative touch-pan-y"
        >
          {gallery.map((src, i) => (
            <img
              key={src + i}
              src={src}
              alt={displayName}
              draggable={false}
              loading={index < 4 && i === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-out select-none ${
                activeSlide === i ? "opacity-100 z-[2]" : "opacity-0 z-[1]"
              }`}
            />
          ))}
        </Link>

        {/* Mobile Prev / Next Tap Arrows (visible on touch / < md screens) */}
        {gallery.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSelectedIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
              }}
              className="md:hidden absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/35 backdrop-blur-[2px] text-white flex items-center justify-center active:scale-95 transition-transform"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSelectedIndex((prev) => (prev + 1) % gallery.length);
              }}
              className="md:hidden absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/35 backdrop-blur-[2px] text-white flex items-center justify-center active:scale-95 transition-transform"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </>
        )}

        {/* Subtle Top-Right Quick Action on Hover */}
        <div className="absolute top-3 end-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {isCustomQuote ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onOpenQuote?.(displayName);
              }}
              className="px-3 py-1.5 rounded-full bg-white/92 hover:bg-[#000202] text-[#000202] hover:text-white text-[9.5px] font-medium uppercase tracking-[0.14em] shadow-sm transition-colors cursor-pointer"
            >
              {cardText.getQuote}
            </button>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                addToCart(product, selectedVariant ?? product.variants?.[0] ?? null, 1);
              }}
              aria-label="Add to cart"
              className="w-8 h-8 rounded-full bg-white/92 hover:bg-[#000202] text-[#000202] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
          )}
        </div>

        {/* Exact Claris Flickity Page Dots (with generous mobile tap hit area) */}
        {gallery.length > 1 && (
          <div className="absolute bottom-[10px] left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-[2px] md:gap-[6px]">
            {gallery.map((_, dotI) => {
              const isSelected = activeSlide === dotI;
              return (
                <button
                  key={dotI}
                  type="button"
                  aria-label={`Slide ${dotI + 1}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedIndex(dotI);
                  }}
                  className="p-2 -m-1 md:p-0 md:m-0 flex items-center justify-center cursor-pointer"
                >
                  <span
                    className="block w-[6px] h-[6px] md:w-[5px] md:h-[5px] rounded-full transition-all duration-200"
                    style={{
                      background: isSelected ? "#ffffff" : "rgba(255,255,255,0.55)",
                      transform: isSelected ? "scale(1.4)" : "scale(1)",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.25)",
                    }}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Exact Claris Card Content Area (#f4f3f0) */}
      <div
        className={`${
          compact ? "p-3 sm:p-[20px]" : "p-[20px]"
        } flex flex-col items-stretch text-start bg-[#f4f3f0] grow`}
      >
        {/* Vendor Row */}
        <div className="w-full mb-[4px] sm:mb-[6px]">
          <Link
            href="/shop"
            className={`reversed-link inline-block font-medium uppercase tracking-[0.16em] text-[#3a4d5c] leading-none ${
              compact ? "text-[9px] sm:text-[11px]" : "text-[11px]"
            }`}
          >
            {product.brand && product.brand !== "Claris Company" ? product.brand : cardText.vendor}
          </Link>
        </div>

        {/* Title + Price / Custom Badge — stacks cleanly in compact 2-col mobile so they never overlap */}
        <div
          className={`flex w-full ${
            compact
              ? "flex-col items-start gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
              : "flex-wrap lg:flex-nowrap items-baseline justify-between gap-3"
          }`}
        >
          <p className="m-0 p-0 flex-1 min-w-0 leading-[1.15]">
            <Link
              href={`/product/${product.slug}`}
              className={`reversed-link inline-block font-editorial font-normal leading-[1.1] tracking-[0.02em] uppercase text-[#101820] ${
                compact
                  ? "text-[15px] sm:text-[clamp(18px,1.4vw,22px)]"
                  : "text-[clamp(18px,1.4vw,22px)]"
              }`}
            >
              {displayName}
            </Link>
          </p>

          <div className="shrink-0 flex items-baseline">
            {isCustomQuote ? (
              <button
                type="button"
                onClick={() => onOpenQuote?.(displayName)}
                className="claris-badge--custom cursor-pointer hover:bg-white/70 transition-colors"
              >
                {cardText.customBadge}
              </button>
            ) : (
              <span
                className={`inline-flex items-baseline rounded-[4px] bg-[#000202] text-white font-semibold leading-none tracking-[0.02em] whitespace-nowrap shadow-[0_2px_6px_rgba(0,0,0,0.12)] ${
                  compact
                    ? "px-2 py-1 text-[11.5px] sm:px-2.5 sm:py-1 sm:text-[14px]"
                    : "px-2.5 py-1 text-[13.5px] sm:text-[14px]"
                }`}
              >
                {hasFromPrefix && (
                  <small className="text-[9.5px] sm:text-[10.5px] font-normal me-1 opacity-80">
                    {cardText.from}
                  </small>
                )}
                {formatPrice(displayPrice, sym)}
              </span>
            )}
          </div>
        </div>

        {/* Stock Status Row */}
        <span
          className={`claris-stock claris-stock--${stockState} ${
            compact ? "!text-[8.5px] sm:!text-[10px] !mt-2" : ""
          }`}
        >
          <i />
          {stockLabel}
        </span>

        {/* Sizes Row */}
        {sizeList.length > 0 && (
          <div
            className={`claris-sizes ${
              compact ? "!text-[8.5px] sm:!text-[10px] !gap-1.5 sm:!gap-2.5" : ""
            }`}
          >
            <span className="claris-sizes__label">{cardText.sizes}</span>
            {sizeList.map((sz, i) => (
              <span
                key={sz + i}
                onClick={() => {
                  const match = product.variants?.find((v) => v.size === sz || v.name === sz);
                  if (match) setSelectedVariant(match);
                }}
                className={`claris-sizes__chip cursor-pointer ${
                  compact ? "!px-1.5 !py-0.5 sm:!px-2 sm:!py-1" : ""
                }`}
              >
                {sz}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
