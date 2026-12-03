"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingConcierge() {
  const { settings, locale, itemCount, setCartOpen } = useStore();

  const url = buildWhatsAppUrl(
    settings.whatsappNumber,
    locale === "ar"
      ? `مرحباً ${settings.ownerName} وفريق ${settings.storeName}!`
      : locale === "en"
        ? `Hello ${settings.ownerName} & ${settings.storeName} Concierge!`
        : `Bonjour ${settings.ownerName} & la conciergerie ${settings.storeName} !`
  );

  if (itemCount > 0) {
    return (
      <button
        type="button"
        onClick={() => setCartOpen(true)}
        aria-label="WhatsApp Concierge Bag"
        className="fixed bottom-5 end-5 z-30 w-11 h-11 rounded-full bg-[#0B0B0B] hover:bg-[#1F8E54] text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer border border-white/15"
      >
        <MessageSquare className="w-5 h-5" strokeWidth={1.7} />
        <span className="absolute -top-1 -end-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#9A8464] text-white text-[9.5px] font-bold flex items-center justify-center">
          {itemCount}
        </span>
      </button>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Concierge"
      className="fixed bottom-5 end-5 z-30 w-11 h-11 rounded-full bg-[#0B0B0B] hover:bg-[#222222] text-white shadow-lg flex items-center justify-center transition-colors border border-white/15"
    >
      <MessageSquare className="w-5 h-5" strokeWidth={1.7} />
    </a>
  );
}
