import React from "react";
import { requireAdmin } from "@/lib/adminGuard";
import { getCategories, getProducts, getSiteSettings } from "@/lib/catalog";
import { AdminLayoutShell } from "@/components/admin/AdminLayoutShell";
import { AdminProductsClient } from "@/components/admin/AdminProductsClient";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const session = await requireAdmin();
  const [settings, products, categories] = await Promise.all([
    getSiteSettings(true),
    getProducts({ onlyActive: false }),
    getCategories(false),
  ]);

  return (
    <AdminLayoutShell adminEmail={session.email} storeName={settings.storeName}>
      <AdminProductsClient
        initialProducts={products}
        categories={categories}
        currencySymbol={settings.currencySymbol}
      />
    </AdminLayoutShell>
  );
}
