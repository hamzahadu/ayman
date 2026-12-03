"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingConcierge() {
  const { settings, locale } = useStore();

  const url = buildWhatsAppUrl(
    settings.whatsappNumber,
    locale === "ar"
      ? `مرحباً فريق ${settings.storeName}! لدي سؤال بخصوص مرايا LED.`
      : locale === "en"
        ? `Hello ${settings.storeName} team! I have a question about your LED mirrors.`
        : `Bonjour l'équipe ${settings.storeName} ! J'ai une question concernant vos miroirs LED.`
  );

  const label =
    locale === "ar"
      ? "اسأل عبر واتساب"
      : locale === "en"
        ? "Ask on WhatsApp"
        : "Question WhatsApp";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 end-5 z-40 group flex items-center gap-2.5 h-12 px-3.5 sm:px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] hover:scale-105 active:scale-95 transition-all duration-200"
    >
      <span className="relative flex items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-35" />
        <WhatsAppIcon className="w-6 h-6 relative" />
      </span>
      <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-[0.12em]">
        {label}
      </span>
    </a>
  );
}
