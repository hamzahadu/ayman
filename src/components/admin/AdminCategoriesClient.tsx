"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, X, Upload, Check, Eye, EyeOff } from "lucide-react";
import { CategoryDTO } from "@/lib/types";
import { useStore } from "@/context/StoreContext";

export function AdminCategoriesClient({ initialCategories }: { initialCategories: CategoryDTO[] }) {
  const { tr } = useStore();
  const [categories, setCategories] = useState<CategoryDTO[]>(initialCategories);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    id: "",
    name: "",
    nameEn: "",
    nameAr: "",
    slug: "",
    description: "",
    descEn: "",
    descAr: "",
    subcategoriesFr: "",
    subcategoriesEn: "",
    subcategoriesAr: "",
    image: "",
    sortOrder: "0",
    isActive: true,
  });

  const notify = (m: string) => {
    setMessage(m);
    setTimeout(() => setMessage(""), 3000);
  };

  const openNew = () => {
    setForm({
      id: "",
      name: "",
      nameEn: "",
      nameAr: "",
      slug: "",
      description: "",
      descEn: "",
      descAr: "",
      subcategoriesFr: "",
      subcategoriesEn: "",
      subcategoriesAr: "",
      image: "",
      sortOrder: String(categories.length + 1),
      isActive: true,
    });
    setModalOpen(true);
  };

  const openEdit = (cat: CategoryDTO) => {
    setForm({
      id: cat.id,
      name: cat.name,
      nameEn: cat.translations?.en?.name || "",
      nameAr: cat.translations?.ar?.name || "",
      slug: cat.slug,
      description: cat.description,
      descEn: cat.translations?.en?.description || "",
      descAr: cat.translations?.ar?.description || "",
      subcategoriesFr: (cat.subcategories || []).join(", "),
      subcategoriesEn: (cat.translations?.en?.subcategories || []).join(", "),
      subcategoriesAr: (cat.translations?.ar?.subcategories || []).join("، "),
      image: cat.image,
      sortOrder: String(cat.sortOrder),
      isActive: cat.isActive,
    });
    setModalOpen(true);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (res.ok) setForm((prev) => ({ ...prev, image: data.url }));
  };

  const splitTags = (s: string) =>
    s
      .split(/[,،]+/)
      .map((x) => x.trim())
      .filter(Boolean);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        slug: form.slug,
        description: form.description,
        image: form.image,
        sortOrder: Number(form.sortOrder) || 0,
        isActive: form.isActive,
        subcategories: splitTags(form.subcategoriesFr),
        translations: {
          en: {
            name: form.nameEn,
            description: form.descEn,
            subcategories: splitTags(form.subcategoriesEn),
          },
          ar: {
            name: form.nameAr,
            description: form.descAr,
            subcategories: splitTags(form.subcategoriesAr),
          },
        },
      };

      const isEdit = Boolean(form.id);
      const url = isEdit ? `/api/admin/categories/${form.id}` : "/api/admin/categories";
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Error saving category");
        return;
      }

      if (isEdit) {
        setCategories((prev) =>
          prev.map((c) => (c.id === form.id ? { ...c, ...data.category } : c))
        );
        notify(`« ${data.category.name} » ✓`);
      } else {
        setCategories((prev) => [...prev, { ...data.category, productCount: 0 }]);
        notify(`« ${data.category.name} » ✓`);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleVisible = async (cat: CategoryDTO) => {
    const res = await fetch(`/api/admin/categories/${cat.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !cat.isActive }),
    });
    if (res.ok) {
      setCategories((prev) =>
        prev.map((c) => (c.id === cat.id ? { ...c, isActive: !cat.isActive } : c))
      );
    }
  };

  const handleDelete = async (cat: CategoryDTO) => {
    if (!confirm(`Delete "${cat.name}" and its linked products?`)) return;
    const res = await fetch(`/api/admin/categories/${cat.id}`, { method: "DELETE" });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== cat.id));
      notify(`Deleted « ${cat.name} »`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B68D4C] font-semibold">
            {tr("adminCategories")}
          </p>
          <h1 className="font-editorial text-4xl font-normal text-[#161412] mt-1">
            {tr("adminCategories")} ({categories.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#161412] hover:bg-[#2C2722] text-white text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{tr("addNew")}</span>
        </button>
      </div>

      {message && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white rounded-2xl border border-[#E7E1D8] overflow-hidden flex flex-col"
          >
            <div className="h-44 bg-[#F2EFE9] relative">
              {cat.image && (
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              )}
              <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-[#161412]/80 text-white text-[10px] font-semibold">
                #{cat.sortOrder} · {cat.productCount || 0} {tr("piecePlural")}
              </span>
              {!cat.isActive && (
                <span className="absolute top-3 end-3 px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-semibold">
                  Hidden
                </span>
              )}
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="font-editorial text-2xl text-[#161412]">{cat.name}</h3>
                {(cat.translations?.ar?.name || cat.translations?.en?.name) && (
                  <p className="text-xs text-[#6E6860] mt-0.5">
                    {cat.translations?.en?.name} · {cat.translations?.ar?.name}
                  </p>
                )}
                <p className="text-xs font-mono text-[#B68D4C] mt-1">/collections/{cat.slug}</p>
                {cat.subcategories?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {cat.subcategories.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E7E1D8] text-[10px] text-[#5C564E]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#F2EFE9]">
                <button
                  type="button"
                  onClick={() => handleToggleVisible(cat)}
                  className="p-2 rounded-full bg-[#F2EFE9] hover:bg-[#E7E1D8] text-[#161412] cursor-pointer"
                  title="Show / Hide"
                >
                  {cat.isActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(cat)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F2EFE9] hover:bg-[#E7E1D8] text-xs font-semibold cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{tr("edit")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(cat)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{tr("delete")}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#161412]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#FAF8F5] rounded-3xl border border-[#E7E1D8] shadow-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 bg-white border-b border-[#E7E1D8] flex items-center justify-between">
              <h2 className="font-editorial text-2xl">
                {form.id ? tr("edit") : tr("addNew")} — {tr("department")}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1.5 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Names in FR / EN / AR */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Nom (Français) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    الاسم (العربية)
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={form.nameAr}
                    onChange={(e) => setForm({ ...form, nameAr: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Name (English)
                  </label>
                  <input
                    type="text"
                    value={form.nameEn}
                    onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Slug URL
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="auto"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Ordre / Sort Order
                  </label>
                  <input
                    type="number"
                    value={form.sortOrder}
                    onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                  />
                </div>
              </div>

              {/* Subcategories (Controls Mega-Menu!) */}
              <div className="p-4 rounded-2xl bg-white border border-[#E7E1D8] space-y-3">
                <p className="text-xs font-semibold text-[#161412]">
                  Sous-catégories du Menu (séparées par des virgules)
                </p>
                <input
                  type="text"
                  value={form.subcategoriesFr}
                  onChange={(e) => setForm({ ...form, subcategoriesFr: e.target.value })}
                  placeholder="FR: Canapés, Tables Basses, Fauteuils..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
                />
                <input
                  type="text"
                  dir="rtl"
                  value={form.subcategoriesAr}
                  onChange={(e) => setForm({ ...form, subcategoriesAr: e.target.value })}
                  placeholder="العربية: أرائك، طاولات، كراسي..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
                />
                <input
                  type="text"
                  value={form.subcategoriesEn}
                  onChange={(e) => setForm({ ...form, subcategoriesEn: e.target.value })}
                  placeholder="EN: Sofas, Coffee Tables, Lounge Chairs..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
                />
              </div>

              {/* Descriptions FR / AR / EN */}
              <div className="space-y-3">
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Description (FR)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-xs"
                />
                <textarea
                  rows={2}
                  dir="rtl"
                  value={form.descAr}
                  onChange={(e) => setForm({ ...form, descAr: e.target.value })}
                  placeholder="الوصف (العربية)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-xs"
                />
                <textarea
                  rows={2}
                  value={form.descEn}
                  onChange={(e) => setForm({ ...form, descEn: e.target.value })}
                  placeholder="Description (EN)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                  Image
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-xs"
                  />
                  <label className="px-4 py-2.5 rounded-xl bg-[#161412] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="w-4 h-4 accent-[#161412]"
                />
                <span>Visible sur la boutique / Visible on store</span>
              </label>

              <div className="pt-3 flex justify-end gap-2.5 border-t border-[#E7E1D8]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#D8D0C5] text-xs font-semibold cursor-pointer"
                >
                  {tr("cancel")}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-7 py-2.5 rounded-full bg-[#161412] text-white text-xs uppercase tracking-wider font-semibold cursor-pointer"
                >
                  {saving ? tr("saving") : tr("saveChanges")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
