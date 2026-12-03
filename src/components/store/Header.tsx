"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { Locale } from "@/lib/i18n";

function MagnetButton({
  children,
  onClick,
  ariaLabel,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  ariaLabel: string;
  className?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.5 }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
        setOffset({ x, y });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className={`p-2 text-white hover:opacity-85 cursor-pointer relative flex items-center justify-center ${className}`}
    >
      {children}
    </motion.button>
  );
}

const LANG_OPTIONS: Array<{ code: Locale; label: string }> = [
  { code: "fr", label: "FR" },
  { code: "ar", label: "AR" },
  { code: "en", label: "EN" },
];

export function Header() {
  const {
    settings,
    locale,
    setLocale,
    itemCount,
    setCartOpen,
    setSearchOpen,
  } = useStore();

  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const navLabels = {
    shop: locale === "ar" ? "المتجر" : locale === "en" ? "Shop" : "Boutique",
    about: locale === "ar" ? "من نحن" : locale === "en" ? "About Us" : "À Propos",
    contact: locale === "ar" ? "اتصل بنا" : locale === "en" ? "Contact" : "Contact",
    menu: locale === "ar" ? "القائمة" : locale === "en" ? "Menu" : "Menu",
    admin: locale === "ar" ? "لوحة التحكم" : locale === "en" ? "Admin Panel" : "Administration",
  };

  const brandName = settings.logoText || settings.storeName || "NOOR";

  const navItems = [
    { href: "/shop", label: navLabels.shop, active: pathname === "/shop" },
    { href: "/about", label: navLabels.about, active: pathname === "/about" },
    { href: "/contact", label: navLabels.contact, active: pathname === "/contact" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-[#000000] text-white border-b border-white/[0.08] transition-[padding] duration-500 ease-[cubic-bezier(0.6,0,0.4,1)] ${
          scrolled ? "py-3" : "py-4 sm:py-5"
        }`}
      >
        <div className="max-w-[1900px] mx-auto px-5 lg:px-12 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu Trigger + BIGGER Commanding "NOOR" Brand Wordmark */}
          <div className="flex items-center gap-3 min-w-[130px] lg:min-w-[220px]">
            <div className="lg:hidden">
              <MagnetButton ariaLabel="Menu" onClick={() => setDrawerOpen(true)}>
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  fill="none"
                >
                  <path strokeLinecap="round" d="M3 6H21M3 12H11M3 18H16" />
                </svg>
              </MagnetButton>
            </div>

            <Link href="/" className="inline-flex items-center group">
              {settings.logoImage ? (
                <img
                  src={settings.logoImage}
                  alt={brandName}
                  className="max-h-[46px] max-w-[170px] w-auto object-contain"
                />
              ) : (
                <span className="font-editorial text-[26px] sm:text-[32px] lg:text-[36px] font-normal tracking-[0.22em] uppercase text-white leading-none transition-opacity duration-300 group-hover:opacity-85">
                  {brandName}
                </span>
              )}
            </Link>
          </div>

          {/* Center: ONLY Shop, About Us & Contact (with Claris Block-Swap Roll Animation) */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center justify-center gap-2 xl:gap-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-active={item.active ? "true" : undefined}
                className="claris-nav-pill"
              >
                <span className="claris-nav-text">{item.label}</span>
                <span className="claris-nav-dup" aria-hidden="true">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Right: Top Header FR | AR | EN Language Switcher + Magnetic Search & Cart */}
          <div className="flex items-center justify-end gap-2 sm:gap-3 min-w-[130px] lg:min-w-[220px]">
            {/* Sleek Top-Bar Language Switcher (FR / AR / EN) */}
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center border border-white/20 rounded-full p-0.5 bg-white/[0.04]"
            >
              {LANG_OPTIONS.map((lang) => {
                const isActive = locale === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLocale(lang.code)}
                    className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-white text-[#000000]"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>

            <MagnetButton ariaLabel="Search" onClick={() => setSearchOpen(true)}>
              <svg
                className="w-[20px] h-[20px]"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                fill="none"
              >
                <path
                  strokeLinecap="round"
                  d="m21 21-3.636-3.636m0 0A9 9 0 1 0 4.636 4.636a9 9 0 0 0 12.728 12.728Z"
                />
              </svg>
            </MagnetButton>

            <MagnetButton ariaLabel="Cart" onClick={() => setCartOpen(true)}>
              <svg
                className="w-[20px] h-[20px]"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                fill="none"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M1 1h.5v0c.226 0 .339 0 .44.007a3 3 0 0 1 2.62 1.976c.034.095.065.204.127.42l.17.597m0 0 1.817 6.358c.475 1.664.713 2.496 1.198 3.114a4 4 0 0 0 1.633 1.231c.727.297 1.592.297 3.322.297h2.285c1.75 0 2.626 0 3.359-.302a4 4 0 0 0 1.64-1.253c.484-.627.715-1.472 1.175-3.161l.06-.221c.563-2.061.844-3.092.605-3.906a3 3 0 0 0-1.308-1.713C19.92 4 18.853 4 16.716 4H4.857ZM12 20a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm8 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"
                />
              </svg>
              {itemCount > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-white text-[#000202] text-[10px] font-bold flex items-center justify-center leading-none">
                  {itemCount}
                </span>
              )}
            </MagnetButton>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: locale === "ar" ? "100%" : "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: locale === "ar" ? "100%" : "-100%" }}
              transition={{ duration: 0.4, ease: [0.3, 1, 0.3, 1] }}
              className="fixed inset-y-0 start-0 z-50 w-[84vw] max-w-sm bg-white text-[#000202] flex flex-col shadow-2xl"
            >
              <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between">
                <span className="font-editorial text-2xl tracking-[0.18em] uppercase">
                  {brandName}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="w-9 h-9 rounded-full border border-black/20 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
                {navItems.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className="block font-editorial text-3xl text-[#000202] hover:opacity-65 transition-opacity"
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="pt-6 border-t border-black/10 flex items-center justify-between">
                  <Link
                    href="/admin"
                    onClick={() => setDrawerOpen(false)}
                    className="text-xs uppercase tracking-[0.16em] text-[#7A5F3E] font-medium"
                  >
                    {navLabels.admin}
                  </Link>

                  <div className="flex items-center gap-2">
                    {LANG_OPTIONS.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => setLocale(l.code)}
                        className={`px-2.5 py-1 rounded-full text-xs uppercase tracking-[0.12em] cursor-pointer ${
                          locale === l.code
                            ? "bg-[#000202] text-white font-semibold"
                            : "text-black/50 hover:text-black"
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
