"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { SUPPORTED_LOCALES } from "@/lib/i18n";

export function LanguageSwitcher({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const { locale, setLocale } = useStore();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center gap-0.5 p-0.5 rounded-full border ${
        variant === "dark"
          ? "bg-white/8 border-white/15 text-white"
          : "th-surface th-border th-text"
      }`}
    >
      <Globe className="w-3.5 h-3.5 mx-1.5 opacity-65 shrink-0" />
      {SUPPORTED_LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLocale(item.code)}
            className={`px-2 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
              active
                ? "th-accent-bg shadow-xs"
                : variant === "dark"
                  ? "text-white/75 hover:text-white"
                  : "opacity-70 hover:opacity-100"
            }`}
          >
            {item.native}
          </button>
        );
      })}
    </div>
  );
}
