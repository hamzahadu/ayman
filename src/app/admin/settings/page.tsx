import React from "react";
import { requireAdmin } from "@/lib/adminGuard";
import { getSiteSettings } from "@/lib/catalog";
import { AdminLayoutShell } from "@/components/admin/AdminLayoutShell";
import { AdminSettingsClient } from "@/components/admin/AdminSettingsClient";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const session = await requireAdmin();
  const settings = await getSiteSettings(true);

  return (
    <AdminLayoutShell adminEmail={session.email} storeName={settings.storeName}>
      <AdminSettingsClient initialSettings={settings} />
    </AdminLayoutShell>
  );
}
