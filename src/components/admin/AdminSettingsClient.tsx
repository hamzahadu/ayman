"use client";

import React, { useState } from "react";
import {
  Save,
  Check,
  Upload,
  Globe,
  Palette,
  LayoutList,
  MessageSquare,
  FileText,
  Shield,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  X,
  CreditCard,
} from "lucide-react";
import { HomepageSectionId, SiteSettingsDTO } from "@/lib/types";
import { THEME_PRESETS, ThemeColors } from "@/lib/themes";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useStore } from "@/context/StoreContext";
import { Locale } from "@/lib/i18n";

type TabId = "brand" | "colors" | "sections" | "whatsapp" | "content" | "security";

const CURRENCY_PRESETS = [
  { code: "MAD", symbol: "MAD", label: "MAD (Dirham Marocain)" },
  { code: "MAD", symbol: "DH", label: "DH (Dirham)" },
  { code: "EUR", symbol: "€", label: "EUR (€)" },
  { code: "USD", symbol: "$", label: "USD ($)" },
  { code: "AED", symbol: "AED", label: "AED" },
];

const SECTION_META: Record<
  HomepageSectionId,
  { fr: string; en: string; ar: string; desc: { fr: string; en: string; ar: string } }
> = {
  hero: {
    fr: "Bannière Principale (Hero)",
    en: "Hero Banner",
    ar: "البانر الرئيسي (Hero)",
    desc: {
      fr: "Grande photo plein écran, titre principal et boutons d'action",
      en: "Full-width hero photograph, headline and call-to-action buttons",
      ar: "صورة رئيسية بعرض الشاشة مع العنوان الرئيسي وأزرار التصفح",
    },
  },
  pillars: {
    fr: "Barre d'Engagements & Confiance",
    en: "Trust & Service Pillars",
    ar: "شريط المزايا والثقة",
    desc: {
      fr: "4 points forts (WhatsApp, livraison Maroc, matériaux, garantie)",
      en: "4 store highlights (WhatsApp, delivery, materials, warranty)",
      ar: "4 نقاط قوة (واتساب، التوصيل، الخامات، الضمان)",
    },
  },
  categories: {
    fr: "Grille des Univers / Catégories",
    en: "Shop by Department Grid",
    ar: "شبكة الأقسام والتصنيفات",
    desc: {
      fr: "Présentation visuelle de vos catégories avec nombre de pièces",
      en: "Visual editorial showcase of all your departments",
      ar: "عرض بصري لجميع أقسام المتجر مع عدد القطع",
    },
  },
  featured: {
    fr: "Produits Vedettes & Best-Sellers",
    en: "Featured & Best Sellers Grid",
    ar: "المنتجات المختارة والأكثر مبيعاً",
    desc: {
      fr: "Produits filtrables par onglets directement sur l'accueil",
      en: "Filterable product showcase right on the homepage",
      ar: "عرض المنتجات مع تبويبات سريعة على الصفحة الرئيسية",
    },
  },
  customBanner: {
    fr: "Bannière Promo Personnalisée",
    en: "Custom Promotional Banner",
    ar: "بانر ترويجي مخصص",
    desc: {
      fr: "Section libre pour une offre spéciale, événement ou showroom",
      en: "Custom split banner for special offers, events or showroom",
      ar: "قسم مخصص للعروض الخاصة أو الإعلانات",
    },
  },
  trade: {
    fr: "Bannière Espace Pro / Architectes",
    en: "Trade Program Banner",
    ar: "بانر برنامج المهنيين والمهندسين",
    desc: {
      fr: "Appel à l'action B2B avec formulaire d'inscription Pro",
      en: "B2B call-to-action opening the Trade application form",
      ar: "دعوة للمهندسين والمصممين مع استمارة تسجيل مهني",
    },
  },
  testimonials: {
    fr: "Avis & Témoignages Clients",
    en: "Client Testimonials",
    ar: "آراء وتقييمات الزبناء",
    desc: {
      fr: "Cartes d'avis clients vérifiés (modifiables dans l'onglet Textes)",
      en: "Verified client review cards (editable in Content tab)",
      ar: "بطاقات آراء الزبناء (قابلة للتعديل في تبويب النصوص)",
    },
  },
  gallery: {
    fr: "Galerie Inspirations / Communauté",
    en: "Community Inspiration Gallery",
    ar: "معرض صور الإلهام والمجتمع",
    desc: {
      fr: "Grille photo style Instagram de vos réalisations clients",
      en: "Instagram-style photo grid of client interiors",
      ar: "شبكة صور على طراز إنستغرام لإبداعات زبنائكم",
    },
  },
};

export function AdminSettingsClient({ initialSettings }: { initialSettings: SiteSettingsDTO }) {
  const { locale, tr } = useStore();
  const [form, setForm] = useState<SiteSettingsDTO>(initialSettings);
  const [activeTab, setActiveTab] = useState<TabId>("brand");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");

  const uploadFile = async (file: File): Promise<string | null> => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || "Upload failed");
      return null;
    }
    return data.url;
  };

  const applyPreset = (presetId: string) => {
    const preset = THEME_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setForm((prev) => ({
      ...prev,
      themePreset: preset.id,
      themeColors: { ...preset.colors },
    }));
  };

  const updateColor = (key: keyof ThemeColors, value: string) => {
    setForm((prev) => ({
      ...prev,
      themePreset: "custom",
      themeColors: { ...prev.themeColors, [key]: value },
    }));
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= form.sections.length) return;
    const next = [...form.sections];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setForm((prev) => ({ ...prev, sections: next }));
  };

  const toggleSection = (index: number) => {
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) => (i === index ? { ...s, enabled: !s.enabled } : s)),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: Record<string, unknown> = { ...form };
      if (newPassword.trim().length > 0) {
        if (newPassword.trim().length < 6) {
          alert("Password must be at least 6 characters.");
          setSaving(false);
          return;
        }
        payload.newPassword = newPassword.trim();
      }

      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Error saving settings");
        return;
      }

      setForm(data.settings);
      setNewPassword("");
      setSavedNotice(tr("savedSuccess"));
      setTimeout(() => setSavedNotice(""), 4000);
    } finally {
      setSaving(false);
    }
  };

  const tabs: Array<{ id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: "brand", label: tr("tabBrand"), icon: Globe },
    { id: "colors", label: tr("tabColors"), icon: Palette },
    { id: "sections", label: tr("tabSections"), icon: LayoutList },
    { id: "whatsapp", label: tr("tabWhatsapp"), icon: MessageSquare },
    { id: "content", label: tr("tabContent"), icon: FileText },
    { id: "security", label: tr("tabSecurity"), icon: Shield },
  ];

  const c = form.themeColors;

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B68D4C] font-semibold">
            No-Code Studio · {form.ownerName}
          </p>
          <h1 className="font-editorial text-4xl font-normal text-[#161412] mt-1">
            {tr("adminSettings")}
          </h1>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#161412] hover:bg-[#2C2722] text-white text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer shadow-sm disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? tr("saving") : tr("saveChanges")}</span>
        </button>
      </div>

      {savedNotice && (
        <div className="px-4 py-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E7E1D8] pb-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors ${
              activeTab === tab.id
                ? "bg-[#161412] text-white"
                : "bg-white border border-[#E7E1D8] text-[#6E6860] hover:text-[#161412]"
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: BRAND & LOGO */}
      {activeTab === "brand" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E1D8] space-y-6">
          <h2 className="font-editorial text-2xl text-[#161412]">{tr("tabBrand")}</h2>

          {/* Logo Upload / Wordmark */}
          <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#161412]">Logo du Site (Image ou Texte)</p>
                <p className="text-xs text-[#6E6860]">
                  Importez votre propre logo (PNG/SVG/JPG) ou utilisez le texte éditorial ci-dessous.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <label className="px-4 py-2.5 rounded-full bg-[#161412] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Importer Logo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadFile(f);
                      if (url) setForm((prev) => ({ ...prev, logoImage: url }));
                    }}
                    className="hidden"
                  />
                </label>
                {form.logoImage && (
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, logoImage: "" }))}
                    className="px-3.5 py-2.5 rounded-full bg-red-50 text-red-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Retirer
                  </button>
                )}
              </div>
            </div>

            {form.logoImage && (
              <div className="p-4 rounded-xl bg-white border border-[#E7E1D8] inline-flex items-center gap-3">
                <img src={form.logoImage} alt="Logo" className="h-12 w-auto object-contain" />
                <span className="text-xs font-mono text-[#6E6860]">{form.logoImage}</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Nom du Site / Store Name
              </label>
              <input
                type="text"
                value={form.storeName}
                onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Logo Texte (Wordmark)
              </label>
              <input
                type="text"
                value={form.logoText}
                onChange={(e) => setForm({ ...form, logoText: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Propriétaire / Owner
              </label>
              <input
                type="text"
                value={form.ownerName}
                onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Langue par défaut du site
              </label>
              <select
                value={form.defaultLanguage}
                onChange={(e) => setForm({ ...form, defaultLanguage: e.target.value as Locale })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm font-medium"
              >
                <option value="fr">Français (FR)</option>
                <option value="ar">العربية (AR - RTL)</option>
                <option value="en">English (EN)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                E-mail de Contact
              </label>
              <input
                type="email"
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Téléphone Affiché
              </label>
              <input
                type="text"
                value={form.contactPhone}
                onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Slogan (FR)
              </label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                الشعار (العربية)
              </label>
              <input
                type="text"
                dir="rtl"
                value={form.content.heroTranslations?.ar?.tagline || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      heroTranslations: {
                        ...form.content.heroTranslations,
                        ar: { ...form.content.heroTranslations?.ar, tagline: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Tagline (EN)
              </label>
              <input
                type="text"
                value={form.content.heroTranslations?.en?.tagline || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      heroTranslations: {
                        ...form.content.heroTranslations,
                        en: { ...form.content.heroTranslations?.en, tagline: e.target.value },
                      },
                    },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Adresse Showroom
              </label>
              <input
                type="text"
                value={form.storeAddress}
                onChange={(e) => setForm({ ...form, storeAddress: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Horaires d&apos;ouverture
              </label>
              <input
                type="text"
                value={form.supportHours}
                onChange={(e) => setForm({ ...form, supportHours: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CURATED COLOR PALETTES + CUSTOM PICKERS */}
      {activeTab === "colors" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E1D8] space-y-6">
            <div>
              <h2 className="font-editorial text-2xl text-[#161412]">
                Combinaisons de Couleurs Harmonieuses
              </h2>
              <p className="text-xs text-[#6E6860] mt-1">
                Choisissez l&apos;une de nos 6 palettes de luxe prêtes à l&apos;emploi, ou ajustez chaque couleur manuellement ci-dessous.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {THEME_PRESETS.map((preset) => {
                const active = form.themePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset.id)}
                    className={`text-start p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      active
                        ? "border-[#B68D4C] bg-[#FAF8F5] shadow-md"
                        : "border-[#E7E1D8] bg-white hover:border-[#B68D4C]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-[#161412]">
                        {preset.name[locale] || preset.name.fr}
                      </span>
                      {active && (
                        <span className="w-5 h-5 rounded-full bg-[#B68D4C] text-[#161412] flex items-center justify-center">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#6E6860] mb-3">
                      {preset.description[locale] || preset.description.fr}
                    </p>
                    <div className="flex items-center gap-1.5">
                      {[
                        preset.colors.bg,
                        preset.colors.muted,
                        preset.colors.accent,
                        preset.colors.buttonBg,
                        preset.colors.footerBg,
                      ].map((hex, i) => (
                        <span
                          key={i}
                          className="h-7 flex-1 rounded-lg border border-black/10"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Mini Preview */}
            <div className="pt-4 border-t border-[#E7E1D8]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6860] mb-3">
                Aperçu en Direct du Thème Sélectionné
              </p>
              <div
                className="rounded-2xl border overflow-hidden shadow-sm"
                style={{ backgroundColor: c.bg, borderColor: c.border, color: c.text }}
              >
                <div
                  className="px-5 py-3 flex items-center justify-between border-b"
                  style={{ backgroundColor: c.headerBg, borderColor: c.border }}
                >
                  <span className="font-editorial text-xl tracking-[0.2em] font-semibold">
                    {form.logoText || form.storeName}
                  </span>
                  <span
                    className="px-3.5 py-1.5 rounded-full text-[11px] font-semibold"
                    style={{ backgroundColor: c.buttonBg, color: c.buttonText }}
                  >
                    Panier (2)
                  </span>
                </div>
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div>
                    <p
                      className="text-[10px] uppercase tracking-[0.2em] font-semibold"
                      style={{ color: c.accent }}
                    >
                      {form.heroEyebrow}
                    </p>
                    <p className="font-editorial text-3xl mt-1">{form.heroHeadline}</p>
                    <p className="text-xs mt-1.5" style={{ color: c.textMuted }}>
                      Aperçu des contrastes texte, boutons et cartes sur votre boutique.
                    </p>
                  </div>
                  <div
                    className="p-4 rounded-xl border space-y-2"
                    style={{ backgroundColor: c.surface, borderColor: c.border }}
                  >
                    <div className="h-12 rounded-lg" style={{ backgroundColor: c.muted }} />
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">38 900 {form.currencySymbol}</span>
                      <span
                        className="px-3 py-1 rounded-full text-[10px] font-semibold"
                        style={{ backgroundColor: c.accent, color: c.accentText }}
                      >
                        Best-Seller
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Individual Color Fine-Tuning */}
            <div className="pt-4 border-t border-[#E7E1D8]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6860] mb-3">
                Ajustement Fin des Couleurs (Optionnel)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {(
                  [
                    { key: "bg", label: "Fond du Site" },
                    { key: "surface", label: "Fond des Cartes" },
                    { key: "muted", label: "Fond Secondaire" },
                    { key: "border", label: "Bordures" },
                    { key: "text", label: "Texte Principal" },
                    { key: "textMuted", label: "Texte Secondaire" },
                    { key: "accent", label: "Couleur Accent / Or" },
                    { key: "accentText", label: "Texte sur Accent" },
                    { key: "buttonBg", label: "Fond Boutons" },
                    { key: "buttonText", label: "Texte Boutons" },
                    { key: "headerBg", label: "Barre Navigation" },
                    { key: "footerBg", label: "Pied de Page" },
                  ] as Array<{ key: keyof ThemeColors; label: string }>
                ).map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] cursor-pointer"
                  >
                    <input
                      type="color"
                      value={c[item.key]}
                      onChange={(e) => updateColor(item.key, e.target.value)}
                      className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#161412] truncate">{item.label}</p>
                      <p className="text-[10px] font-mono text-[#6E6860] uppercase">{c[item.key]}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SECTIONS ORDER & HERO */}
      {activeTab === "sections" && (
        <div className="space-y-6">
          {/* Homepage Section Reorder & Visibility */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E1D8] space-y-5">
            <div>
              <h2 className="font-editorial text-2xl text-[#161412]">
                Ordre & Visibilité des Sections de l&apos;Accueil
              </h2>
              <p className="text-xs text-[#6E6860] mt-1">
                Utilisez les flèches pour déplacer n&apos;importe quelle section vers le haut ou le bas, et l&apos;icône œil pour l&apos;afficher ou la masquer.
              </p>
            </div>

            <div className="space-y-2.5">
              {form.sections.map((section, idx) => {
                const meta = SECTION_META[section.id];
                if (!meta) return null;
                return (
                  <div
                    key={section.id}
                    className={`flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all ${
                      section.enabled
                        ? "bg-[#FAF8F5] border-[#E7E1D8]"
                        : "bg-stone-100/70 border-stone-200 opacity-65"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-7 h-7 rounded-full bg-[#161412] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#161412]">
                          {meta[locale] || meta.fr}
                        </p>
                        <p className="text-xs text-[#6E6860] truncate">
                          {meta.desc[locale] || meta.desc.fr}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveSection(idx, -1)}
                        title="Move Up"
                        className="p-2 rounded-lg bg-white border border-[#E7E1D8] hover:border-[#161412] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === form.sections.length - 1}
                        onClick={() => moveSection(idx, 1)}
                        title="Move Down"
                        className="p-2 rounded-lg bg-white border border-[#E7E1D8] hover:border-[#161412] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSection(idx)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                          section.enabled
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-stone-200 text-stone-700"
                        }`}
                      >
                        {section.enabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        <span className="hidden sm:inline">
                          {section.enabled ? "Visible" : "Masqué"}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Announcement Bar + Hero Editor */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E1D8] space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-2xl text-[#161412]">Bandeau d&apos;Annonce & Hero</h2>
              <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.announcementEnabled}
                  onChange={(e) => setForm({ ...form, announcementEnabled: e.target.checked })}
                  className="w-4 h-4 accent-[#161412]"
                />
                <span>Afficher le bandeau supérieur</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={form.announcementText}
                onChange={(e) => setForm({ ...form, announcementText: e.target.value })}
                placeholder="Bandeau (FR)"
                className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
              />
              <input
                type="text"
                dir="rtl"
                value={form.content.heroTranslations?.ar?.announcementText || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      heroTranslations: {
                        ...form.content.heroTranslations,
                        ar: { ...form.content.heroTranslations?.ar, announcementText: e.target.value },
                      },
                    },
                  })
                }
                placeholder="شريط الإعلان (العربية)"
                className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
              />
              <input
                type="text"
                value={form.content.heroTranslations?.en?.announcementText || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      heroTranslations: {
                        ...form.content.heroTranslations,
                        en: { ...form.content.heroTranslations?.en, announcementText: e.target.value },
                      },
                    },
                  })
                }
                placeholder="Announcement (EN)"
                className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#E7E1D8]">
              <input
                type="text"
                value={form.heroHeadline}
                onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
                placeholder="Titre Hero (FR)"
                className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm font-medium"
              />
              <input
                type="text"
                dir="rtl"
                value={form.content.heroTranslations?.ar?.headline || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      heroTranslations: {
                        ...form.content.heroTranslations,
                        ar: { ...form.content.heroTranslations?.ar, headline: e.target.value },
                      },
                    },
                  })
                }
                placeholder="العنوان الرئيسي (العربية)"
                className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm font-medium"
              />
              <input
                type="text"
                value={form.content.heroTranslations?.en?.headline || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      heroTranslations: {
                        ...form.content.heroTranslations,
                        en: { ...form.content.heroTranslations?.en, headline: e.target.value },
                      },
                    },
                  })
                }
                placeholder="Hero Headline (EN)"
                className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <textarea
                rows={2}
                value={form.heroSubheadline}
                onChange={(e) => setForm({ ...form, heroSubheadline: e.target.value })}
                placeholder="Sous-titre Hero (FR)"
                className="px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
              />
              <textarea
                rows={2}
                dir="rtl"
                value={form.content.heroTranslations?.ar?.subheadline || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      heroTranslations: {
                        ...form.content.heroTranslations,
                        ar: { ...form.content.heroTranslations?.ar, subheadline: e.target.value },
                      },
                    },
                  })
                }
                placeholder="الوصف الرئيسي (العربية)"
                className="px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
              />
              <textarea
                rows={2}
                value={form.content.heroTranslations?.en?.subheadline || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      heroTranslations: {
                        ...form.content.heroTranslations,
                        en: { ...form.content.heroTranslations?.en, subheadline: e.target.value },
                      },
                    },
                  })
                }
                placeholder="Hero Subheadline (EN)"
                className="px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Photographie de Fond Hero
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.heroImage}
                  onChange={(e) => setForm({ ...form, heroImage: e.target.value })}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
                />
                <label className="px-4 py-2.5 rounded-xl bg-[#161412] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Importer</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadFile(f);
                      if (url) setForm((prev) => ({ ...prev, heroImage: url }));
                    }}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: WHATSAPP & CURRENCY */}
      {activeTab === "whatsapp" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E1D8] space-y-6">
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#1F8E54]/10 border border-[#1F8E54]/25">
            <WhatsAppIcon className="w-6 h-6 text-[#156E3F] shrink-0 mt-0.5" />
            <div className="text-xs text-[#1B3A2A] leading-relaxed">
              <p className="font-semibold text-sm text-[#114A2B]">
                Conciergerie WhatsApp Active
              </p>
              Tous les paniers sont envoyés avec les détails complets directement vers ce numéro WhatsApp.
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Numéro WhatsApp (avec indicatif, chiffres uniquement — ex. 212661489210) *
              </label>
              <input
                type="text"
                required
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Message d&apos;introduction WhatsApp (FR)
              </label>
              <textarea
                rows={2}
                value={form.whatsappGreeting}
                onChange={(e) => setForm({ ...form, whatsappGreeting: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                Message de clôture WhatsApp (FR)
              </label>
              <textarea
                rows={2}
                value={form.whatsappFooterNote}
                onChange={(e) => setForm({ ...form, whatsappFooterNote: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
          </div>

          <div className="pt-5 border-t border-[#E7E1D8] space-y-4">
            <h3 className="font-semibold text-sm text-[#161412]">Devise & Seuil de Livraison Offerte</h3>
            <div className="flex flex-wrap gap-2">
              {CURRENCY_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() =>
                    setForm({ ...form, currencyCode: preset.code, currencySymbol: preset.symbol })
                  }
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold cursor-pointer ${
                    form.currencySymbol === preset.symbol
                      ? "bg-[#B68D4C] text-[#161412]"
                      : "bg-[#FAF8F5] border border-[#E7E1D8] text-[#6E6860]"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                value={form.currencyCode}
                onChange={(e) => setForm({ ...form, currencyCode: e.target.value })}
                placeholder="Code (MAD)"
                className="px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
              <input
                type="text"
                value={form.currencySymbol}
                onChange={(e) => setForm({ ...form, currencySymbol: e.target.value })}
                placeholder="Symbole (MAD)"
                className="px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
              <input
                type="number"
                value={form.freeShippingThreshold}
                onChange={(e) =>
                  setForm({ ...form, freeShippingThreshold: Number(e.target.value) || 0 })
                }
                placeholder="Seuil livraison offerte"
                className="px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8] flex items-start gap-3">
            <CreditCard className="w-5 h-5 text-[#B68D4C] shrink-0 mt-0.5" />
            <p className="text-xs text-[#5C564E] leading-relaxed">
              Architecture prête pour ajouter <strong>CMI Maroc</strong>, <strong>Stripe</strong> ou{" "}
              <strong>PayPal</strong> ultérieurement sans restructurer la boutique.
            </p>
          </div>
        </div>
      )}

      {/* TAB 5: EDITABLE TESTIMONIALS, GALLERY & CUSTOM BANNER */}
      {activeTab === "content" && (
        <div className="space-y-6">
          {/* Custom Promo Banner Editor */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E1D8] space-y-4">
            <h2 className="font-editorial text-2xl text-[#161412]">Bannière Promo Personnalisée</h2>
            <p className="text-xs text-[#6E6860]">
              Activez et placez cette bannière où vous voulez depuis l&apos;onglet &ldquo;Sections & Ordre&rdquo;.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={form.content.customBanner.title.fr}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      customBanner: {
                        ...form.content.customBanner,
                        title: { ...form.content.customBanner.title, fr: e.target.value },
                      },
                    },
                  })
                }
                placeholder="Titre (FR)"
                className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
              />
              <input
                type="text"
                dir="rtl"
                value={form.content.customBanner.title.ar}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      customBanner: {
                        ...form.content.customBanner,
                        title: { ...form.content.customBanner.title, ar: e.target.value },
                      },
                    },
                  })
                }
                placeholder="العنوان (العربية)"
                className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
              />
              <input
                type="text"
                value={form.content.customBanner.title.en}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      customBanner: {
                        ...form.content.customBanner,
                        title: { ...form.content.customBanner.title, en: e.target.value },
                      },
                    },
                  })
                }
                placeholder="Title (EN)"
                className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
              />
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.content.customBanner.image}
                onChange={(e) =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      customBanner: { ...form.content.customBanner, image: e.target.value },
                    },
                  })
                }
                placeholder="Image URL"
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
              />
              <label className="px-4 py-2 rounded-xl bg-[#161412] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Upload
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const url = await uploadFile(f);
                    if (url)
                      setForm((prev) => ({
                        ...prev,
                        content: {
                          ...prev.content,
                          customBanner: { ...prev.content.customBanner, image: url },
                        },
                      }));
                  }}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Testimonials Manager */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E1D8] space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-2xl text-[#161412]">
                Avis Clients ({form.content.testimonials.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    content: {
                      ...form.content,
                      testimonials: [
                        ...form.content.testimonials,
                        {
                          author: "Nouveau Client",
                          location: { fr: "Casablanca", en: "Casablanca", ar: "الدار البيضاء" },
                          piece: { fr: "Collection EPIC", en: "EPIC Collection", ar: "تشكيلة EPIC" },
                          quote: {
                            fr: "Qualité exceptionnelle et service impeccable.",
                            en: "Exceptional quality and impeccable service.",
                            ar: "جودة استثنائية وخدمة رائعة.",
                          },
                        },
                      ],
                    },
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#161412] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Ajouter un Avis
              </button>
            </div>

            <div className="space-y-4">
              {form.content.testimonials.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8] space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      value={item.author}
                      onChange={(e) => {
                        const list = [...form.content.testimonials];
                        list[idx] = { ...list[idx], author: e.target.value };
                        setForm({ ...form, content: { ...form.content, testimonials: list } });
                      }}
                      placeholder="Nom Client"
                      className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#E7E1D8] text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={item.location.fr}
                      onChange={(e) => {
                        const list = [...form.content.testimonials];
                        list[idx] = {
                          ...list[idx],
                          location: { fr: e.target.value, en: e.target.value, ar: e.target.value },
                        };
                        setForm({ ...form, content: { ...form.content, testimonials: list } });
                      }}
                      placeholder="Ville"
                      className="w-40 px-3 py-2 rounded-xl bg-white border border-[#E7E1D8] text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const list = form.content.testimonials.filter((_, i) => i !== idx);
                        setForm({ ...form, content: { ...form.content, testimonials: list } });
                      }}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <textarea
                      rows={2}
                      value={item.quote.fr}
                      onChange={(e) => {
                        const list = [...form.content.testimonials];
                        list[idx] = { ...list[idx], quote: { ...list[idx].quote, fr: e.target.value } };
                        setForm({ ...form, content: { ...form.content, testimonials: list } });
                      }}
                      placeholder="Avis (FR)"
                      className="px-3 py-2 rounded-xl bg-white border border-[#E7E1D8] text-xs"
                    />
                    <textarea
                      rows={2}
                      dir="rtl"
                      value={item.quote.ar}
                      onChange={(e) => {
                        const list = [...form.content.testimonials];
                        list[idx] = { ...list[idx], quote: { ...list[idx].quote, ar: e.target.value } };
                        setForm({ ...form, content: { ...form.content, testimonials: list } });
                      }}
                      placeholder="الرأي (العربية)"
                      className="px-3 py-2 rounded-xl bg-white border border-[#E7E1D8] text-xs"
                    />
                    <textarea
                      rows={2}
                      value={item.quote.en}
                      onChange={(e) => {
                        const list = [...form.content.testimonials];
                        list[idx] = { ...list[idx], quote: { ...list[idx].quote, en: e.target.value } };
                        setForm({ ...form, content: { ...form.content, testimonials: list } });
                      }}
                      placeholder="Quote (EN)"
                      className="px-3 py-2 rounded-xl bg-white border border-[#E7E1D8] text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Community Gallery Manager */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E1D8] space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-2xl text-[#161412]">
                Galerie Photos ({form.content.gallery.length})
              </h2>
              <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#161412] text-white text-xs font-semibold cursor-pointer">
                <Plus className="w-3.5 h-3.5" /> Ajouter Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const url = await uploadFile(f);
                    if (url) {
                      setForm((prev) => ({
                        ...prev,
                        content: {
                          ...prev.content,
                          gallery: [
                            ...prev.content.gallery,
                            {
                              image: url,
                              handle: "@epic.maroc",
                              caption: { fr: "Réalisation EPIC", en: "EPIC Project", ar: "مشروع EPIC" },
                            },
                          ],
                        },
                      }));
                    }
                  }}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {form.content.gallery.map((g, idx) => (
                <div key={idx} className="relative rounded-2xl overflow-hidden border border-[#E7E1D8] bg-[#FAF8F5]">
                  <img src={g.image} alt="" className="w-full h-32 object-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      const next = form.content.gallery.filter((_, i) => i !== idx);
                      setForm({ ...form, content: { ...form.content, gallery: next } });
                    }}
                    className="absolute top-2 end-2 w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  <div className="p-2">
                    <input
                      type="text"
                      value={g.handle}
                      onChange={(e) => {
                        const next = [...form.content.gallery];
                        next[idx] = { ...next[idx], handle: e.target.value };
                        setForm({ ...form, content: { ...form.content, gallery: next } });
                      }}
                      className="w-full text-[11px] font-medium bg-transparent focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: SOCIAL & SECURITY */}
      {activeTab === "security" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7E1D8] space-y-6">
          <h2 className="font-editorial text-2xl text-[#161412]">Réseaux Sociaux</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="url"
              value={form.instagramUrl}
              onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
              placeholder="Instagram URL"
              className="px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
            />
            <input
              type="url"
              value={form.pinterestUrl}
              onChange={(e) => setForm({ ...form, pinterestUrl: e.target.value })}
              placeholder="Pinterest URL"
              className="px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
            />
            <input
              type="url"
              value={form.facebookUrl}
              onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
              placeholder="Facebook URL"
              className="px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
            />
            <input
              type="url"
              value={form.tiktokUrl}
              onChange={(e) => setForm({ ...form, tiktokUrl: e.target.value })}
              placeholder="TikTok URL"
              className="px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
            />
          </div>

          <div className="pt-6 border-t border-[#E7E1D8] space-y-4">
            <h2 className="font-editorial text-2xl text-[#161412]">
              Sécurité Compte Propriétaire ({form.ownerName})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                  E-mail Admin
                </label>
                <input
                  type="email"
                  value={form.adminEmail || ""}
                  onChange={(e) => setForm({ ...form, adminEmail: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                  Nouveau Mot de Passe
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min 6 caractères (laisser vide si inchangé)"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
