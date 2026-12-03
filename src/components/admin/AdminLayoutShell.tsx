"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  MessageSquareText,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function AdminLayoutShell({
  children,
  adminEmail,
  storeName = "EPIC",
}: {
  children: React.ReactNode;
  adminEmail: string;
  storeName?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { tr, settings } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { href: "/admin", label: tr("adminOverview"), icon: LayoutDashboard, exact: true },
    { href: "/admin/products", label: tr("adminProducts"), icon: Package },
    { href: "/admin/categories", label: tr("adminCategories"), icon: FolderTree },
    { href: "/admin/orders", label: tr("adminOrders"), icon: MessageSquareText },
    { href: "/admin/settings", label: tr("adminSettings"), icon: Settings },
  ];

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const renderLinks = () => (
    <nav className="space-y-1.5 flex-1">
      {navItems.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname?.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              active
                ? "bg-[#B68D4C] text-[#161412] font-semibold shadow-sm"
                : "text-[#C9C0B4] hover:bg-white/8 hover:text-white"
            }`}
          >
            <item.icon className="w-4 h-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#161412] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 shrink-0 bg-[#161412] text-[#FAF8F5] p-6 border-e border-[#2A2520] sticky top-0 h-screen">
        <div className="mb-6">
          <Link href="/admin" className="block">
            <span className="font-editorial text-3xl font-semibold tracking-[0.26em] text-white">
              {storeName}
            </span>
          </Link>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#CFAF77] mt-1 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" /> {tr("adminPortalTitle")} · {settings.ownerName}
          </p>
        </div>

        {/* Admin Language Switcher (FR / عربي / EN) */}
        <div className="mb-6">
          <LanguageSwitcher variant="dark" />
        </div>

        {renderLinks()}

        <div className="pt-6 border-t border-[#2A2520] space-y-2.5">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/6 hover:bg-white/12 text-xs font-medium text-[#E7E1D8] transition-colors"
          >
            <span>{tr("viewLiveStore")}</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#CFAF77]" />
          </Link>

          <div className="px-4 py-2 text-[11px] text-[#8E867C] truncate">
            {settings.ownerName} · {adminEmail}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-medium text-[#E08A7B] hover:bg-red-500/12 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{tr("signOut")}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-[#161412]/60 backdrop-blur-sm"
          />
          <aside className="relative z-10 w-72 bg-[#161412] text-[#FAF8F5] p-6 flex flex-col h-full">
            <div className="flex items-center justify-between mb-6">
              <span className="font-editorial text-2xl font-semibold tracking-[0.24em]">
                {storeName}
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-2 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mb-5">
              <LanguageSwitcher variant="dark" />
            </div>
            {renderLinks()}
            <div className="pt-4 border-t border-[#2A2520] space-y-2">
              <Link
                href="/"
                target="_blank"
                className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/8 text-xs"
              >
                <span>{tr("viewLiveStore")}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs text-[#E08A7B] cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{tr("signOut")}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 z-30 bg-white border-b border-[#E7E1D8] px-4 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Menu"
              className="p-2 -ms-2 text-[#161412] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-editorial text-xl font-semibold tracking-[0.18em]">
              {storeName}
            </span>
          </div>
          <LanguageSwitcher />
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-[1400px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
