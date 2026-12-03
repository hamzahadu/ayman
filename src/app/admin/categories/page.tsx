import React from "react";
import { requireAdmin } from "@/lib/adminGuard";
import { getCategories, getSiteSettings } from "@/lib/catalog";
import { AdminLayoutShell } from "@/components/admin/AdminLayoutShell";
import { AdminCategoriesClient } from "@/components/admin/AdminCategoriesClient";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const session = await requireAdmin();
  const [settings, categories] = await Promise.all([
    getSiteSettings(true),
    getCategories(false),
  ]);

  return (
    <AdminLayoutShell adminEmail={session.email} storeName={settings.storeName}>
      <AdminCategoriesClient initialCategories={categories} />
    </AdminLayoutShell>
  );
}
