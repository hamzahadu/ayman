"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, Clock, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { pickLocalized } from "@/lib/i18n";

export function Footer() {
  const { settings, categories, locale, tr, setTradeModalOpen, showToast } = useStore();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Invalid email", "info");
      } else {
        showToast(tr("toastNewsletterOk"));
        setEmail("");
      }
    } catch {
      showToast("Error", "info");
    } finally {
      setSubmitting(false);
    }
  };

  const tagline = pickLocalized(locale, settings.tagline, {
    en: settings.content.heroTranslations?.en?.tagline,
    ar: settings.content.heroTranslations?.ar?.tagline,
  });

  const whatsappDirect = buildWhatsAppUrl(
    settings.whatsappNumber,
    locale === "ar"
      ? `مرحباً ${settings.ownerName} وفريق ${settings.storeName}!`
      : locale === "en"
        ? `Hello ${settings.ownerName} & ${settings.storeName} Concierge!`
        : `Bonjour ${settings.ownerName} & la conciergerie ${settings.storeName} !`
  );

  return (
    <footer className="th-footer border-t border-white/10">
      {/* Newsletter Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.24em] th-accent font-semibold mb-3">
              {tr("newsletterEyebrow")}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight mb-2">
              {tr("newsletterTitle")}
            </h2>
            <p className="text-sm opacity-75 max-w-xl">{tr("newsletterSub")}</p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 opacity-50 absolute start-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tr("emailPlaceholder")}
                  className="w-full ps-11 pe-4 py-3.5 rounded-full bg-white/8 border border-white/15 text-sm placeholder:opacity-50 focus:outline-none focus:border-[var(--theme-accent)] transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full th-accent-bg font-semibold text-xs uppercase tracking-[0.16em] transition-all cursor-pointer disabled:opacity-60 hover:opacity-90"
              >
                <span>{submitting ? tr("subscribing") : tr("subscribe")}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-5">
          <Link href="/" className="inline-block">
            {settings.logoImage ? (
              <img src={settings.logoImage} alt={settings.storeName} className="h-10 w-auto object-contain" />
            ) : (
              <span className="font-editorial text-4xl font-semibold tracking-[0.28em]">
                {settings.logoText || settings.storeName}
              </span>
            )}
          </Link>
          <p className="text-sm opacity-75 leading-relaxed max-w-sm">
            {tagline} — {settings.storeName} ({settings.ownerName}).
          </p>

          <a
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#1F8E54]/20 border border-[#1F8E54]/40 hover:bg-[#1F8E54] text-white transition-all"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0 text-[#4ADE80]" />
            <div className="text-start">
              <p className="text-xs font-semibold">
                {tr("concierge")} — {settings.ownerName}
              </p>
              <p className="text-[11px] opacity-80">{tr("whatsappDirect")}</p>
            </div>
          </a>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-[11px] uppercase tracking-[0.22em] th-accent font-semibold mb-5">
            {tr("department")}
          </h3>
          <ul className="space-y-3 text-sm opacity-80">
            <li>
              <Link href="/shop" className="hover:opacity-100">
                {tr("shopAll")}
              </Link>
            </li>
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link href={`/collections/${cat.slug}`} className="hover:opacity-100">
                  {pickLocalized(locale, cat.name, {
                    en: cat.translations?.en?.name,
                    ar: cat.translations?.ar?.name,
                  })}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-[11px] uppercase tracking-[0.22em] th-accent font-semibold mb-5">
            {tr("servicesTitle")}
          </h3>
          <ul className="space-y-3 text-sm opacity-80">
            <li>
              <button
                type="button"
                onClick={() => setTradeModalOpen(true)}
                className="hover:opacity-100 cursor-pointer"
              >
                {tr("tradeProgram")}
              </button>
            </li>
            <li>
              <Link href="/cart" className="hover:opacity-100">
                {tr("yourBag")}
              </Link>
            </li>
            <li>
              <Link href="/shop?sale=true" className="hover:opacity-100">
                {tr("privateSavings")}
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:opacity-100 th-accent">
                {tr("adminPortal")} ({settings.ownerName})
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-4">
          <h3 className="text-[11px] uppercase tracking-[0.22em] th-accent font-semibold mb-5">
            {tr("showroomTitle")}
          </h3>
          <ul className="space-y-3.5 text-sm opacity-80">
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 th-accent mt-0.5 shrink-0" />
              <span dir="ltr">{settings.contactPhone}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 th-accent mt-0.5 shrink-0" />
              <span>{settings.contactEmail}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 th-accent mt-0.5 shrink-0" />
              <span>{settings.storeAddress}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 th-accent mt-0.5 shrink-0" />
              <span className="text-xs leading-relaxed">{settings.supportHours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs opacity-75">
          <p>
            © {new Date().getFullYear()} {settings.storeName} · {settings.ownerName}. {tr("allRightsReserved")}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <LanguageSwitcher variant="dark" />
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 th-accent" />
              <span>
                {tr("whatsappActiveBadge")} · {settings.currencySymbol}
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
