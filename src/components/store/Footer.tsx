"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, Clock } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Footer() {
  const { settings, tr, showToast } = useStore();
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
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 flex flex-col sm:flex-row items-start justify-between gap-10">
        <div>
          <Link href="/" className="inline-block">
            {settings.logoImage ? (
              <img src={settings.logoImage} alt={settings.storeName} className="h-10 w-auto object-contain" />
            ) : (
              <span className="font-editorial text-4xl font-semibold tracking-[0.28em]">
                {settings.logoText || settings.storeName}
              </span>
            )}
          </Link>
        </div>

        <div className="space-y-4">
          <h3 className="text-[11px] uppercase tracking-[0.22em] th-accent font-semibold mb-4">
            {tr("showroomTitle")}
          </h3>
          <ul className="space-y-3 text-sm opacity-80">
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
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 flex items-center justify-between text-xs opacity-75">
          <p>
            © {new Date().getFullYear()} {settings.storeName} · {settings.ownerName}. {tr("allRightsReserved")}
          </p>
        </div>
      </div>
    </footer>
  );
}
