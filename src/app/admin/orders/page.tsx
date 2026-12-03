import React from "react";
import { requireAdmin } from "@/lib/adminGuard";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/catalog";
import { AdminLayoutShell } from "@/components/admin/AdminLayoutShell";
import { AdminOrdersClient } from "@/components/admin/AdminOrdersClient";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const session = await requireAdmin();
  const [settings, ordersRaw] = await Promise.all([
    getSiteSettings(true),
    prisma.whatsAppOrder.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  const orders = ordersRaw.map((o) => ({
    ...o,
    items: JSON.parse(o.itemsJson || "[]"),
    createdAt: o.createdAt.toISOString(),
  }));

  return (
    <AdminLayoutShell adminEmail={session.email} storeName={settings.storeName}>
      <AdminOrdersClient initialOrders={orders} />
    </AdminLayoutShell>
  );
}
