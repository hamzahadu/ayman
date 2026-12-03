import React from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/adminGuard";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/catalog";
import { getDemoStore } from "@/lib/demo-store";
import { AdminLayoutShell } from "@/components/admin/AdminLayoutShell";
import { formatPrice } from "@/lib/types";
import {
  Package,
  MessageSquareText,
  TrendingUp,
  FolderTree,
  Plus,
  Settings,
  AlertTriangle,
  ArrowRight,
  Users,
} from "lucide-react";

export const dynamic = "force-dynamic";

const STATUS_FR: Record<string, string> = {
  NEW: "NOUVELLE",
  CONTACTED: "CONTACTÉE",
  CONFIRMED: "CONFIRMÉE",
  COMPLETED: "LIVRÉE",
  CANCELLED: "ANNULÉE",
};

export default async function AdminOverviewPage() {
  const session = await requireAdmin();
  const settings = await getSiteSettings(true);

  let totalProducts = 0;
  let activeProducts = 0;
  let totalCategories = 0;
  let recentOrders: Array<{
    id: string;
    orderNumber: string;
    status: string;
    customerName: string | null;
    customerCity: string | null;
    total: number;
    currencySymbol: string;
    createdAt: Date;
    itemCount: number;
  }> = [];
  let orderCount = 0;
  let orderSum = 0;
  let newOrdersCount = 0;
  let lowStockProducts: Array<{
    id: string;
    name: string;
    sku: string;
    stock: number;
  }> = [];
  let subscribersCount = 0;
  let tradeCount = 0;

  let loadedFromDb = false;
  if (process.env.DATABASE_URL) {
    try {
      const [
        dbTotalProducts,
        dbActiveProducts,
        dbTotalCategories,
        dbRecentOrders,
        orderAgg,
        dbNewOrdersCount,
        dbLowStockProducts,
        dbSubscribersCount,
        dbTradeCount,
      ] = await Promise.all([
        prisma.product.count(),
        prisma.product.count({ where: { isActive: true } }),
        prisma.category.count(),
        prisma.whatsAppOrder.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
        prisma.whatsAppOrder.aggregate({ _count: { id: true }, _sum: { total: true } }),
        prisma.whatsAppOrder.count({ where: { status: "NEW" } }),
        prisma.product.findMany({
          where: { stock: { lte: 6 } },
          orderBy: { stock: "asc" },
          take: 5,
        }),
        prisma.newsletterSubscriber.count(),
        prisma.tradeApplication.count(),
      ]);

      totalProducts = dbTotalProducts;
      activeProducts = dbActiveProducts;
      totalCategories = dbTotalCategories;
      recentOrders = dbRecentOrders.map((o) => ({
        id: o.id,
        orderNumber: o.orderNumber,
        status: o.status,
        customerName: o.customerName,
        customerCity: o.customerCity,
        total: o.total,
        currencySymbol: o.currencySymbol,
        createdAt: o.createdAt,
        itemCount: JSON.parse(o.itemsJson || "[]").length,
      }));
      orderCount = orderAgg._count.id;
      orderSum = orderAgg._sum.total || 0;
      newOrdersCount = dbNewOrdersCount;
      lowStockProducts = dbLowStockProducts;
      subscribersCount = dbSubscribersCount;
      tradeCount = dbTradeCount;
      loadedFromDb = true;
    } catch {
      loadedFromDb = false;
    }
  }

  if (!loadedFromDb) {
    const demo = getDemoStore();
    totalProducts = demo.products.length;
    activeProducts = demo.products.filter((p) => p.isActive).length;
    totalCategories = demo.categories.length;
    recentOrders = demo.orders.slice(0, 6).map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      status: o.status,
      customerName: o.customerName || null,
      customerCity: o.customerCity || null,
      total: o.total,
      currencySymbol: o.currencySymbol,
      createdAt: new Date(o.createdAt),
      itemCount: o.items.length,
    }));
    orderCount = demo.orders.length;
    orderSum = demo.orders.reduce((sum, o) => sum + o.total, 0);
    newOrdersCount = demo.orders.filter((o) => o.status === "NEW").length;
    lowStockProducts = [...demo.products]
      .filter((p) => p.stock <= 6)
      .sort((a, b) => a.stock - b.stock)
      .slice(0, 5)
      .map((p) => ({ id: p.id, name: p.name, sku: p.sku, stock: p.stock }));
    subscribersCount = 18;
    tradeCount = 4;
  }

  const sym = settings.currencySymbol || "MAD";

  return (
    <AdminLayoutShell adminEmail={session.email} storeName={settings.storeName}>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B68D4C] font-semibold">
              Bonjour Ayman · Tableau de Bord
            </p>
            <h1 className="font-editorial text-4xl font-normal text-[#161412] mt-1">
              Vue d&apos;Ensemble EPIC Maroc
            </h1>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#161412] hover:bg-[#2C2722] text-white text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter un Produit</span>
            </Link>
            <Link
              href="/admin/settings"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E7E1D8] hover:border-[#161412] text-[#161412] text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
            >
              <Settings className="w-4 h-4 text-[#B68D4C]" />
              <span>Paramètres</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-[#E7E1D8] shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6860]">
                Catalogue Produits
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] text-[#B68D4C] flex items-center justify-center">
                <Package className="w-4 h-4" />
              </div>
            </div>
            <p className="font-editorial text-4xl font-semibold text-[#161412]">{totalProducts}</p>
            <p className="text-xs text-[#6E6860] mt-1">{activeProducts} visibles en ligne</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E7E1D8] shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6860]">
                Commandes WhatsApp
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#1F8E54]/12 text-[#156E3F] flex items-center justify-center">
                <MessageSquareText className="w-4 h-4" />
              </div>
            </div>
            <p className="font-editorial text-4xl font-semibold text-[#161412]">
              {orderCount}
            </p>
            <p className="text-xs text-[#156E3F] font-medium mt-1">
              {newOrdersCount} en attente de réponse
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E7E1D8] shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6860]">
                Volume Paniers WhatsApp
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] text-[#B68D4C] flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#161412]">
              {formatPrice(orderSum, sym)}
            </p>
            <p className="text-xs text-[#6E6860] mt-1">Valeur cumulée des demandes</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E7E1D8] shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6860]">
                Communauté & Pro
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] text-[#B68D4C] flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <p className="font-editorial text-4xl font-semibold text-[#161412]">
              {subscribersCount + tradeCount}
            </p>
            <p className="text-xs text-[#6E6860] mt-1">
              {totalCategories} univers · {tradeCount} contacts Pro
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E7E1D8] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E7E1D8] flex items-center justify-between">
              <h2 className="font-semibold text-sm text-[#161412]">
                Dernières Commandes WhatsApp
              </h2>
              <Link
                href="/admin/orders"
                className="text-xs font-semibold text-[#B68D4C] hover:text-[#161412] flex items-center gap-1"
              >
                <span>Tout Gérer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="divide-y divide-[#F2EFE9]">
              {recentOrders.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#6E6860]">
                  Aucune commande WhatsApp pour l&apos;instant. Chaque panier envoyé par un client apparaîtra ici.
                </div>
              ) : (
                recentOrders.map((order) => (
                    <div
                      key={order.id}
                      className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF8F5] transition-colors"
                    >
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-[#161412]">
                            {order.orderNumber}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                              order.status === "NEW"
                                ? "bg-amber-100 text-amber-800"
                                : order.status === "CONFIRMED" || order.status === "COMPLETED"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-stone-200 text-stone-700"
                            }`}
                          >
                            {STATUS_FR[order.status] || order.status}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[#161412] mt-1">
                          {order.customerName || "Client Invité"}{" "}
                          <span className="text-xs text-[#6E6860] font-normal">
                            · {order.itemCount} {order.itemCount <= 1 ? "article" : "articles"}
                            {order.customerCity ? ` · ${order.customerCity}` : ""}
                          </span>
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-semibold text-sm text-[#161412]">
                          {formatPrice(order.total, order.currencySymbol)}
                        </p>
                        <p className="text-[11px] text-[#6E6860]">
                          {order.createdAt.toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-[#E7E1D8] p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-4 h-4 text-[#B68D4C]" />
                <h2 className="font-semibold text-sm text-[#161412]">Alerte Stock Bas</h2>
              </div>
              <div className="space-y-3">
                {lowStockProducts.length === 0 ? (
                  <p className="text-xs text-[#6E6860]">Tous vos produits sont bien approvisionnés.</p>
                ) : (
                  lowStockProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between text-xs pb-2.5 border-b border-[#F2EFE9] last:border-0 last:pb-0"
                    >
                      <div className="min-w-0 pr-3">
                        <p className="font-medium text-[#161412] truncate">{p.name}</p>
                        <p className="text-[11px] text-[#6E6860] font-mono">{p.sku}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold shrink-0">
                        {p.stock} restants
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-[#161412] text-white rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#CFAF77] text-xs font-semibold uppercase tracking-wider">
                <FolderTree className="w-4 h-4" />
                <span>Mode de Commande Actif</span>
              </div>
              <p className="font-editorial text-2xl">Conciergerie WhatsApp</p>
              <p className="text-xs text-[#A79F95] leading-relaxed">
                Numéro WhatsApp configuré : <strong className="text-white">+{settings.whatsappNumber}</strong>.
                L&apos;architecture est déjà prête pour intégrer CMI ou Stripe quand vous le souhaiterez.
              </p>
              <Link
                href="/admin/settings"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#CFAF77] hover:text-white pt-1"
              >
                <span>Configurer WhatsApp & Paramètres</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AdminLayoutShell>
  );
}
