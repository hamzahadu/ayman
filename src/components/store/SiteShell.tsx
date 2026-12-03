"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { SearchModal } from "./SearchModal";
import { QuickViewModal } from "./QuickViewModal";
import { TradeModal } from "./TradeModal";
import { WishlistDrawer } from "./WishlistDrawer";
import { FloatingConcierge } from "./FloatingConcierge";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col th-bg th-text">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
      <SearchModal />
      <QuickViewModal />
      <TradeModal />
      <FloatingConcierge />
    </div>
  );
}
