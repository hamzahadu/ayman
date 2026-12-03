"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShoppingBag,
  CheckCircle2,
  Copy,
  ExternalLink,
  ShieldCheck,
  Banknote,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/types";
import { buildWhatsAppOrderMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export default function CartPage() {
  const {
    settings,
    locale,
    tr,
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    savings,
    itemCount,
    showToast,
  } = useStore();

  const [paymentMethod, setPaymentMethod] = useState<"CASH_ON_DELIVERY" | "WHATSAPP_CONCIERGE">(
    "CASH_ON_DELIVERY"
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sentOrder, setSentOrder] = useState<{
    orderNumber: string;
    paymentMethod: "CASH_ON_DELIVERY" | "WHATSAPP_CONCIERGE";
    whatsappUrl: string;
    whatsappMessage: string;
  } | null>(null);

  const sym = settings.currencySymbol || "MAD";

  const previewMessage = useMemo(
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

  const handleWhatsAppCheckout = async (e: React.FormEvent) => {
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
          paymentMethod,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Error", "info");
        return;
      }
      setSentOrder({
        orderNumber: data.order.orderNumber,
        paymentMethod,
        whatsappUrl: data.whatsappUrl,
        whatsappMessage: data.whatsappMessage,
      });
      if (paymentMethod === "WHATSAPP_CONCIERGE") {
        window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
      }
      showToast(`${data.order.orderNumber} ✓`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen th-bg py-12 sm:py-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="mb-10">
          <p className="text-[11px] uppercase tracking-[0.24em] th-accent font-semibold mb-2">
            {tr("whatsappConcierge")} · {settings.storeName}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal th-text">
            {tr("yourBag")} ({itemCount})
          </h1>
        </div>

        {sentOrder ? (
          <div className="max-w-2xl mx-auto th-surface rounded-3xl p-8 sm:p-12 border th-border text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#1F8E54]/15 text-[#1F8E54] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] th-accent font-semibold">
              {sentOrder.orderNumber}
            </p>
            <h2 className="font-editorial text-4xl th-text">
              {sentOrder.paymentMethod === "CASH_ON_DELIVERY"
                ? locale === "ar"
                  ? "تم تسجيل طلبك بنجاح"
                  : locale === "en"
                    ? "Order Confirmed"
                    : "Commande enregistrée"
                : tr("readyToSendTitle")}
            </h2>
            <p className="text-sm th-text-muted leading-relaxed">
              {sentOrder.paymentMethod === "CASH_ON_DELIVERY"
                ? locale === "ar"
                  ? "سيتصل بك فريقنا قريباً لتأكيد التوصيل والدفع عند الاستلام."
                  : locale === "en"
                    ? "Our team will call you shortly to confirm delivery and cash-on-delivery payment."
                    : "Notre équipe vous contactera sous peu pour confirmer la livraison. Paiement en espèces à la réception."
                : tr("readyToSendDesc")}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-3">
              <a
                href={sentOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1F8E54] hover:bg-[#156E3F] text-white text-xs uppercase tracking-[0.14em] font-semibold"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{tr("reopenWhatsapp")}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(sentOrder.whatsappMessage);
                  showToast(tr("toastCopied"));
                }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border th-border th-text text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{tr("copyOrderMsg")}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                clearCart();
                setSentOrder(null);
              }}
              className="text-xs th-text-muted underline underline-offset-4 cursor-pointer pt-2"
            >
              {tr("clearBagContinue")}
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="th-surface rounded-3xl p-14 border th-border text-center space-y-4">
            <ShoppingBag className="w-10 h-10 th-accent mx-auto" strokeWidth={1.5} />
            <h2 className="font-editorial text-3xl th-text">{tr("emptyBagTitle")}</h2>
            <p className="text-sm th-text-muted max-w-md mx-auto">{tr("emptyBagDesc")}</p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full th-btn text-xs uppercase tracking-[0.16em] font-semibold mt-2"
            >
              <span>{tr("exploreCollection")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex flex-col sm:flex-row gap-5 p-5 rounded-3xl th-surface border th-border"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    className="w-full sm:w-28 h-36 rounded-2xl overflow-hidden th-muted shrink-0"
                  >
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] th-accent font-semibold">
                          {item.brand}
                        </p>
                        <Link href={`/product/${item.slug}`} className="font-editorial text-2xl th-text">
                          {item.name}
                        </Link>
                        {item.variantName && (
                          <p className="text-xs th-text-muted mt-1">
                            {item.variantName} · {item.sku}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="p-2 th-text-muted hover:text-red-500 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t th-border">
                      <div className="inline-flex items-center rounded-full border th-border th-bg">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="p-2 th-text cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold th-text">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="p-2 th-text cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-end">
                        <p className="text-lg font-semibold th-text">
                          {formatPrice(item.price * item.quantity, sym)}
                        </p>
                        <p className="text-xs th-text-muted">
                          {formatPrice(item.price, sym)} {tr("perUnit")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleWhatsAppCheckout}
                className="th-surface rounded-3xl p-6 sm:p-8 border th-border space-y-5 sticky top-[104px]"
              >
                <div className="space-y-2 pb-4 border-b th-border">
                  <p className="text-[11px] uppercase tracking-[0.16em] th-text-muted font-semibold">
                    {locale === "ar"
                      ? "اختر طريقة الطلب والدفع"
                      : locale === "en"
                        ? "Choose Order & Payment Method"
                        : "Mode de commande & paiement"}
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("CASH_ON_DELIVERY")}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        paymentMethod === "CASH_ON_DELIVERY"
                          ? "border-[#141414] bg-[#141414] text-white"
                          : "th-bg th-border th-text"
                      }`}
                    >
                      <Banknote className="w-4 h-4 mb-1.5" />
                      <p className="text-xs font-semibold">
                        {locale === "ar"
                          ? "الدفع عند الاستلام"
                          : locale === "en"
                            ? "Pay on Delivery"
                            : "Paiement à la livraison"}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("WHATSAPP_CONCIERGE")}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        paymentMethod === "WHATSAPP_CONCIERGE"
                          ? "border-[#1F8E54] bg-[#1F8E54] text-white"
                          : "th-bg th-border th-text"
                      }`}
                    >
                      <WhatsAppIcon className="w-4 h-4 mb-1.5" />
                      <p className="text-xs font-semibold">
                        {locale === "ar"
                          ? "عبر واتساب"
                          : locale === "en"
                            ? "Via WhatsApp"
                            : "Via WhatsApp"}
                      </p>
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={tr("fullNameLabel")}
                    className="w-full px-4 py-3 rounded-xl th-bg border th-border th-text text-sm"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={tr("phoneLabel")}
                      className="px-4 py-3 rounded-xl th-bg border th-border th-text text-sm"
                    />
                    <input
                      type="text"
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      placeholder={tr("cityLabel")}
                      className="px-4 py-3 rounded-xl th-bg border th-border th-text text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder={tr("addressLabel")}
                    className="w-full px-4 py-3 rounded-xl th-bg border th-border th-text text-sm"
                  />
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={tr("notesLabel")}
                    className="w-full px-4 py-3 rounded-xl th-bg border th-border th-text text-sm resize-none"
                  />
                </div>

                <div className="pt-3 border-t th-border space-y-2 text-sm">
                  {savings > 0 && (
                    <div className="flex justify-between text-[#1F8E54] text-xs font-medium">
                      <span>{tr("privateEventSavings")}</span>
                      <span>-{formatPrice(savings, sym)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-baseline">
                    <span className="th-text-muted">{tr("estimatedTotal")}</span>
                    <span className="font-editorial text-3xl font-semibold th-text">
                      {formatPrice(subtotal, sym)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full py-4 px-6 rounded-full text-white text-xs uppercase tracking-[0.14em] font-semibold flex items-center justify-center gap-2.5 shadow-lg cursor-pointer ${
                    paymentMethod === "CASH_ON_DELIVERY"
                      ? "bg-[#141414] hover:bg-[#2a2a2a]"
                      : "bg-[#1F8E54] hover:bg-[#156E3F]"
                  }`}
                >
                  {paymentMethod === "CASH_ON_DELIVERY" ? (
                    <Banknote className="w-4 h-4" />
                  ) : (
                    <WhatsAppIcon className="w-4 h-4" />
                  )}
                  <span>
                    {submitting
                      ? tr("sendingWhatsapp")
                      : paymentMethod === "CASH_ON_DELIVERY"
                        ? locale === "ar"
                          ? "تأكيد الطلب · الدفع عند الاستلام"
                          : locale === "en"
                            ? "Confirm Order (Pay on Delivery)"
                            : "Confirmer · Paiement à la livraison"
                        : tr("sendBagWhatsapp")}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <details className="text-xs th-text-muted">
                  <summary className="cursor-pointer font-medium">{tr("previewWhatsappMsg")}</summary>
                  <pre className="mt-2.5 p-3 rounded-xl th-muted font-mono text-[11px] whitespace-pre-wrap leading-relaxed th-text">
                    {previewMessage}
                  </pre>
                </details>

                <p className="text-[11px] th-text-muted flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 th-accent shrink-0" />
                  {tr("paymentComingSoon")}
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
