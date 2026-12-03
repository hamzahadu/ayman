"use client";

import React, { useMemo, useState } from "react";
import {
  ChevronDown,
  Trash2,
  MapPin,
  Phone,
  Check,
  ExternalLink,
  Banknote,
} from "lucide-react";
import { WhatsAppOrderDTO, formatPrice } from "@/lib/types";
import { buildWhatsAppUrl, sanitizePhoneNumber } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const STATUS_OPTIONS = [
  { code: "NEW", label: "NOUVELLE" },
  { code: "CONTACTED", label: "CONTACTÉE" },
  { code: "CONFIRMED", label: "CONFIRMÉE" },
  { code: "COMPLETED", label: "LIVRÉE" },
  { code: "CANCELLED", label: "ANNULÉE" },
];

const STATUS_LABEL: Record<string, string> = Object.fromEntries(
  STATUS_OPTIONS.map((o) => [o.code, o.label])
);

const STATUS_STYLES: Record<string, string> = {
  NEW: "bg-amber-100 text-amber-800 border-amber-200",
  CONTACTED: "bg-blue-100 text-blue-800 border-blue-200",
  CONFIRMED: "bg-emerald-100 text-emerald-800 border-emerald-200",
  COMPLETED: "bg-teal-100 text-teal-800 border-teal-200",
  CANCELLED: "bg-stone-200 text-stone-700 border-stone-300",
};

export function AdminOrdersClient({ initialOrders }: { initialOrders: WhatsAppOrderDTO[] }) {
  const [orders, setOrders] = useState<WhatsAppOrderDTO[]>(initialOrders);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(initialOrders[0]?.id ?? null);
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => {
    if (statusFilter === "ALL") return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  const notify = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 2800);
  };

  const handleStatusChange = async (orderId: string, status: string) => {
    const res = await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
      notify(`Statut mis à jour : ${STATUS_LABEL[status] || status}`);
    }
  };

  const handleDelete = async (order: WhatsAppOrderDTO) => {
    if (!confirm(`Supprimer la demande WhatsApp ${order.orderNumber} ?`)) return;
    const res = await fetch(`/api/admin/orders/${order.id}`, { method: "DELETE" });
    if (res.ok) {
      setOrders((prev) => prev.filter((o) => o.id !== order.id));
      notify(`Demande ${order.orderNumber} supprimée`);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#B68D4C] font-semibold">
          Suivi Conciergerie · Ayman
        </p>
        <h1 className="font-editorial text-4xl font-normal text-[#161412] mt-1">
          Commandes WhatsApp ({orders.length})
        </h1>
        <p className="text-sm text-[#6E6860] mt-1">
          Chaque panier envoyé par vos clients sur WhatsApp est automatiquement enregistré ici pour votre suivi.
        </p>
      </div>

      {notice && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{notice}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setStatusFilter("ALL")}
          className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors ${
            statusFilter === "ALL"
              ? "bg-[#161412] text-white"
              : "bg-white border border-[#E7E1D8] text-[#6E6860] hover:text-[#161412]"
          }`}
        >
          TOUTES
        </button>
        {STATUS_OPTIONS.map((s) => (
          <button
            key={s.code}
            type="button"
            onClick={() => setStatusFilter(s.code)}
            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors ${
              statusFilter === s.code
                ? "bg-[#161412] text-white"
                : "bg-white border border-[#E7E1D8] text-[#6E6860] hover:text-[#161412]"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E7E1D8] p-12 text-center text-sm text-[#6E6860]">
            Aucune commande WhatsApp dans ce statut.
          </div>
        ) : (
          filtered.map((order) => {
            const expanded = expandedId === order.id;
            const isCOD =
              order.paymentMethod === "CASH_ON_DELIVERY" ||
              order.whatsappMessage?.includes("Paiement à la livraison") ||
              order.whatsappMessage?.includes("Cash on Delivery") ||
              order.whatsappMessage?.includes("الدفع عند الاستلام");
            const replyUrl = order.customerPhone
              ? buildWhatsAppUrl(
                  sanitizePhoneNumber(order.customerPhone),
                  `Bonjour ${order.customerName || ""}, ici Ayman de NOOR Maroc suite à votre commande ${order.orderNumber}. Je suis à votre disposition pour confirmer la disponibilité et la livraison.`
                )
              : null;

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-[#E7E1D8] overflow-hidden shadow-xs"
              >
                <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? null : order.id)}
                    className="flex-1 text-left flex items-start gap-3 cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-4 h-4 text-[#B68D4C] mt-1 transition-transform shrink-0 ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-sm font-bold text-[#161412]">
                          {order.orderNumber}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${
                            STATUS_STYLES[order.status] || "bg-stone-100 text-stone-700"
                          }`}
                        >
                          {STATUS_LABEL[order.status] || order.status}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border ${
                            isCOD
                              ? "bg-[#141414] text-white border-[#141414]"
                              : "bg-[#1F8E54]/10 text-[#156E3F] border-[#1F8E54]/30"
                          }`}
                        >
                          {isCOD ? (
                            <>
                              <Banknote className="w-3 h-3" />
                              <span>Paiement à la livraison</span>
                            </>
                          ) : (
                            <>
                              <WhatsAppIcon className="w-3 h-3" />
                              <span>WhatsApp</span>
                            </>
                          )}
                        </span>
                        <span className="text-xs text-[#6E6860]">
                          {new Date(order.createdAt).toLocaleString("fr-FR")}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#161412] mt-1">
                        {order.customerName || "Client Invité"}{" "}
                        <span className="font-normal text-[#6E6860]">
                          · {order.items.length} {order.items.length <= 1 ? "article" : "articles"}
                        </span>
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#6E6860] mt-1">
                        {order.customerPhone && (
                          <span className="inline-flex items-center gap-1">
                            <Phone className="w-3 h-3 text-[#B68D4C]" /> {order.customerPhone}
                          </span>
                        )}
                        {order.customerCity && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#B68D4C]" /> {order.customerCity}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>

                  <div className="flex flex-wrap items-center gap-3 pl-7 md:pl-0">
                    <div className="text-right mr-2">
                      <p className="font-editorial text-2xl font-semibold text-[#161412]">
                        {formatPrice(order.total, order.currencySymbol)}
                      </p>
                      <p className="text-[10px] uppercase tracking-wider text-[#6E6860]">
                        {isCOD ? "Paiement à la livraison" : "WhatsApp Conciergerie"}
                      </p>
                    </div>

                    {(order.status === "NEW" || order.status === "CONTACTED") && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(order.id, "CONFIRMED")}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Confirmer</span>
                      </button>
                    )}

                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs font-semibold cursor-pointer"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.label}
                        </option>
                      ))}
                    </select>

                    {replyUrl && (
                      <a
                        href={replyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1F8E54] hover:bg-[#156E3F] text-white text-xs font-semibold"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>Répondre</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDelete(order)}
                      title="Supprimer"
                      className="p-2 rounded-xl text-[#8E867C] hover:text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div className="px-6 py-5 bg-[#FAF8F5] border-t border-[#E7E1D8] grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-7 space-y-3">
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-[#6E6860]">
                        Pièces Demandées
                      </p>
                      {order.items.map((item, idx) => (
                        <div
                          key={item.key + idx}
                          className="flex items-center gap-3.5 p-3 rounded-xl bg-white border border-[#E7E1D8]"
                        >
                          <img
                            src={item.image || "/images/hero-living.jpg"}
                            alt={item.name}
                            className="w-12 h-14 rounded-lg object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#161412] truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#6E6860]">
                              {item.variantName ? `${item.variantName} · ` : ""}Réf. : {item.sku}
                            </p>
                          </div>
                          <div className="text-right text-xs">
                            <p className="font-semibold text-[#161412]">
                              {item.quantity} × {formatPrice(item.price, order.currencySymbol)}
                            </p>
                            <p className="text-[#6E6860]">
                              = {formatPrice(item.price * item.quantity, order.currencySymbol)}
                            </p>
                          </div>
                        </div>
                      ))}

                      {(order.customerAddress || order.notes) && (
                        <div className="p-3.5 rounded-xl bg-white border border-[#E7E1D8] text-xs space-y-1">
                          {order.customerAddress && (
                            <p>
                              <strong>Adresse :</strong> {order.customerAddress}
                            </p>
                          )}
                          {order.notes && (
                            <p>
                              <strong>Notes client :</strong> {order.notes}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-5">
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-2">
                        Message WhatsApp Envoyé
                      </p>
                      <pre className="p-4 rounded-xl bg-white border border-[#E7E1D8] font-mono text-[11px] text-[#2A2622] whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto">
                        {order.whatsappMessage}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
