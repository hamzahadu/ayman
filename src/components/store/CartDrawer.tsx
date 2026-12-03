"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Copy,
  ExternalLink,
  ShieldCheck,
  Truck,
  Eye,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/types";
import { buildWhatsAppOrderMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export function CartDrawer() {
  const {
    settings,
    locale,
    tr,
    cart,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    savings,
    itemCount,
    showToast,
  } = useStore();

  const [step, setStep] = useState<"bag" | "concierge" | "sent">("bag");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sentResult, setSentResult] = useState<{
    orderNumber: string;
    whatsappUrl: string;
    whatsappMessage: string;
  } | null>(null);

  const sym = settings.currencySymbol || "MAD";
  const threshold = settings.freeShippingThreshold || 15000;
  const remainingForFreeShipping = Math.max(0, threshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / threshold) * 100);

  const livePreviewMessage = useMemo(
    () =>
      buildWhatsAppOrderMessage({
        orderNumber: "EP-PREVIEW",
        locale,
        items: cart,
        customerName,
        customerPhone,
        customerCity,
        customerAddress,
        notes,
        settings,
      }),
    [locale, cart, customerName, customerPhone, customerCity, customerAddress, notes, settings]
  );

  const handleClose = () => {
    setCartOpen(false);
    setTimeout(() => {
      if (step === "sent") {
        setStep("bag");
        setSentResult(null);
      }
    }, 300);
  };

  const handleSendWhatsAppOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          items: cart,
          customerName,
          customerPhone,
          customerCity,
          customerAddress,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Error", "info");
        return;
      }

      setSentResult({
        orderNumber: data.order.orderNumber,
        whatsappUrl: data.whatsappUrl,
        whatsappMessage: data.whatsappMessage,
      });
      setStep("sent");
      window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
      showToast(`${data.order.orderNumber} ✓`);
    } catch {
      showToast("Network error", "info");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    const text = sentResult?.whatsappMessage || livePreviewMessage;
    try {
      await navigator.clipboard.writeText(text);
      showToast(tr("toastCopied"));
    } catch {
      showToast("Copy error", "info");
    }
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 end-0 z-50 w-full max-w-[460px] th-bg shadow-2xl flex flex-col border-s th-border"
          >
            <div className="px-6 py-5 border-b th-border flex items-center justify-between th-surface">
              <div className="flex items-center gap-3">
                {step === "concierge" && (
                  <button
                    type="button"
                    onClick={() => setStep("bag")}
                    className="p-1.5 rounded-full th-muted th-text cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <div>
                  <h2 className="font-editorial text-2xl font-medium th-text leading-none">
                    {step === "bag" && tr("yourBag")}
                    {step === "concierge" && tr("whatsappConcierge")}
                    {step === "sent" && tr("orderDispatched")}
                  </h2>
                  <p className="text-[11px] uppercase tracking-[0.14em] th-text-muted mt-1">
                    {step === "sent"
                      ? sentResult?.orderNumber
                      : `${itemCount} ${itemCount <= 1 ? tr("selectedSingular") : tr("selectedPlural")}`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close"
                className="p-2 rounded-full th-muted th-text cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {step === "bag" && cart.length > 0 && (
              <div className="px-6 py-3 th-muted border-b th-border">
                <div className="flex items-center justify-between text-xs th-text mb-1.5">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Truck className="w-3.5 h-3.5 th-accent" />
                    {remainingForFreeShipping === 0
                      ? tr("freeDeliveryUnlocked")
                      : tr("addMoreForFreeDelivery", {
                          amount: formatPrice(remainingForFreeShipping, sym),
                        })}
                  </span>
                  <span className="text-[11px] font-semibold th-accent">
                    {Math.round(shippingProgress)}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-black/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${shippingProgress}%` }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: "var(--theme-accent)" }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === "bag" && (
                <>
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <div className="w-16 h-16 rounded-full th-muted flex items-center justify-center mb-5">
                        <ShoppingBag className="w-7 h-7 th-text-muted" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-editorial text-2xl th-text mb-2">{tr("emptyBagTitle")}</h3>
                      <p className="text-sm th-text-muted max-w-xs mb-7 leading-relaxed">
                        {tr("emptyBagDesc")}
                      </p>
                      <Link
                        href="/shop"
                        onClick={handleClose}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full th-btn text-xs uppercase tracking-[0.16em] font-semibold"
                      >
                        <span>{tr("exploreCollection")}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div
                          key={item.key}
                          className="flex gap-4 p-3.5 rounded-2xl th-surface border th-border"
                        >
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={handleClose}
                            className="w-20 h-24 rounded-xl overflow-hidden th-muted shrink-0"
                          >
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </Link>

                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <p className="text-[10px] uppercase tracking-[0.16em] th-accent font-semibold">
                                  {item.brand}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.key)}
                                  className="th-text-muted hover:text-red-500 cursor-pointer p-0.5"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <Link
                                href={`/product/${item.slug}`}
                                onClick={handleClose}
                                className="text-sm font-medium th-text line-clamp-2 leading-snug mt-0.5"
                              >
                                {item.name}
                              </Link>
                              {item.variantName && (
                                <p className="text-xs th-text-muted mt-1 truncate">{item.variantName}</p>
                              )}
                            </div>

                            <div className="flex items-center justify-between mt-3">
                              <div className="inline-flex items-center rounded-full border th-border th-bg">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                  className="p-1.5 th-text cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-7 text-center text-xs font-semibold th-text">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                  className="p-1.5 th-text cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <p className="text-sm font-semibold th-text">
                                {formatPrice(item.price * item.quantity, sym)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {step === "concierge" && (
                <form id="whatsapp-concierge-form" onSubmit={handleSendWhatsAppOrder} className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#1F8E54]/12 border border-[#1F8E54]/30 flex items-start gap-3">
                    <WhatsAppIcon className="w-5 h-5 text-[#1F8E54] shrink-0 mt-0.5" />
                    <div className="text-xs th-text leading-relaxed">
                      <p className="font-semibold mb-0.5">{tr("directWhatsappTitle")}</p>
                      <span className="opacity-85">{tr("directWhatsappDesc")}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider th-text-muted font-semibold mb-1.5">
                        {tr("fullNameLabel")}
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl th-surface border th-border th-text text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider th-text-muted font-semibold mb-1.5">
                          {tr("phoneLabel")}
                        </label>
                        <input
                          type="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+212 6 00 00 00 00"
                          className="w-full px-4 py-2.5 rounded-xl th-surface border th-border th-text text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider th-text-muted font-semibold mb-1.5">
                          {tr("cityLabel")}
                        </label>
                        <input
                          type="text"
                          value={customerCity}
                          onChange={(e) => setCustomerCity(e.target.value)}
                          placeholder="Casablanca, Rabat..."
                          className="w-full px-4 py-2.5 rounded-xl th-surface border th-border th-text text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider th-text-muted font-semibold mb-1.5">
                        {tr("addressLabel")}
                      </label>
                      <input
                        type="text"
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl th-surface border th-border th-text text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider th-text-muted font-semibold mb-1.5">
                        {tr("notesLabel")}
                      </label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl th-surface border th-border th-text text-sm resize-none"
                      />
                    </div>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setShowPreview((p) => !p)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium th-text-muted hover:opacity-100 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 th-accent" />
                      <span>{showPreview ? tr("hideWhatsappMsg") : tr("previewWhatsappMsg")}</span>
                    </button>

                    {showPreview && (
                      <pre className="mt-2.5 p-3.5 rounded-xl th-muted th-text text-[11px] font-mono whitespace-pre-wrap leading-relaxed border th-border">
                        {livePreviewMessage}
                      </pre>
                    )}
                  </div>
                </form>
              )}

              {step === "sent" && sentResult && (
                <div className="py-6 text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-[#1F8E54]/15 text-[#1F8E54] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] th-accent font-semibold">
                      {sentResult.orderNumber}
                    </p>
                    <h3 className="font-editorial text-3xl th-text mt-1">
                      {tr("readyToSendTitle")}
                    </h3>
                    <p className="text-sm th-text-muted mt-2 leading-relaxed">
                      {tr("readyToSendDesc")}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <a
                      href={sentResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#1F8E54] hover:bg-[#156E3F] text-white text-xs uppercase tracking-[0.14em] font-semibold shadow-lg"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>{tr("reopenWhatsapp")}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full border th-border th-text text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{tr("copyOrderMsg")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        clearCart();
                        handleClose();
                      }}
                      className="w-full py-2.5 text-xs th-text-muted underline underline-offset-4 cursor-pointer"
                    >
                      {tr("clearBagContinue")}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {cart.length > 0 && step !== "sent" && (
              <div className="px-6 py-5 th-surface border-t th-border space-y-4">
                <div className="space-y-1.5 text-sm">
                  {savings > 0 && (
                    <div className="flex items-center justify-between text-xs text-[#1F8E54] font-medium">
                      <span>{tr("privateEventSavings")}</span>
                      <span>-{formatPrice(savings, sym)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="th-text-muted">{tr("estimatedTotal")}</span>
                    <span className="font-editorial text-2xl font-semibold th-text">
                      {formatPrice(subtotal, sym)}
                    </span>
                  </div>
                </div>

                {step === "bag" ? (
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setStep("concierge")}
                      className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-[#1F8E54] hover:bg-[#156E3F] text-white text-xs uppercase tracking-[0.14em] font-semibold shadow-md cursor-pointer"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>{tr("checkoutViaWhatsapp")}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <div className="flex items-center justify-between text-[11px] th-text-muted pt-0.5">
                      <span className="flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 th-accent" />
                        {tr("noOnlinePayment")}
                      </span>
                      <Link href="/cart" onClick={handleClose} className="underline underline-offset-4">
                        {tr("fullBagPage")}
                      </Link>
                    </div>
                  </div>
                ) : (
                  <button
                    type="submit"
                    form="whatsapp-concierge-form"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-[#1F8E54] hover:bg-[#156E3F] text-white text-xs uppercase tracking-[0.14em] font-semibold shadow-md cursor-pointer disabled:opacity-60"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{submitting ? tr("sendingWhatsapp") : tr("sendBagWhatsapp")}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
