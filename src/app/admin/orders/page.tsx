import React from "react";
import { requireAdmin } from "@/lib/adminGuard";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/catalog";
import { getDemoStore } from "@/lib/demo-store";
import { AdminLayoutShell } from "@/components/admin/AdminLayoutShell";
import { AdminOrdersClient } from "@/components/admin/AdminOrdersClient";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const session = await requireAdmin();
  const settings = await getSiteSettings(true);

  let orders = getDemoStore().orders;

  if (process.env.DATABASE_URL) {
    try {
      const ordersRaw = await prisma.whatsAppOrder.findMany({ orderBy: { createdAt: "desc" } });
      orders = ordersRaw.map((o) => ({
        ...o,
        items: JSON.parse(o.itemsJson || "[]"),
        createdAt: o.createdAt.toISOString(),
      }));
    } catch {
      orders = getDemoStore().orders;
    }
  }

  return (
    <AdminLayoutShell adminEmail={session.email} storeName={settings.storeName}>
      <AdminOrdersClient initialOrders={orders} />
    </AdminLayoutShell>
  );
}
