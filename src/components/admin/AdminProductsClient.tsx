"use client";

import React, { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Upload,
  ImagePlus,
  Check,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";
import { CategoryDTO, ProductDTO, formatPrice } from "@/lib/types";

interface VariantDraft {
  name: string;
  finishHex: string;
  size: string;
  sku: string;
  price: string;
  stock: string;
}

const EMPTY_FORM = {
  id: "",
  name: "",
  nameAr: "",
  nameEn: "",
  slug: "",
  brand: "ATELIER EPIC",
  sku: "",
  categoryId: "",
  subcategory: "",
  price: "",
  compareAtPrice: "",
  stock: "10",
  shortDesc: "",
  shortDescAr: "",
  shortDescEn: "",
  description: "",
  descriptionAr: "",
  descriptionEn: "",
  materials: "",
  dimensions: "",
  shippingInfo: "Livraison Gants Blancs partout au Maroc · 5 à 10 jours ouvrés",
  warranty: "Garantie Artisanale & Architecturale 5 Ans",
  isFeatured: false,
  isBestSeller: false,
  isNew: true,
  isActive: true,
};

export function AdminProductsClient({
  initialProducts,
  categories,
  currencySymbol,
}: {
  initialProducts: ProductDTO[];
  categories: CategoryDTO[];
  currencySymbol: string;
}) {
  const [products, setProducts] = useState<ProductDTO[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const [form, setForm] = useState(EMPTY_FORM);
  const [images, setImages] = useState<string[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [variants, setVariants] = useState<VariantDraft[]>([]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (catFilter !== "all" && p.categoryId !== catFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, search, catFilter]);

  const notify = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(""), 3200);
  };

  const openCreateModal = () => {
    setForm({
      ...EMPTY_FORM,
      categoryId: categories[0]?.id || "",
    });
    setImages([]);
    setImageUrlInput("");
    setVariants([]);
    setModalOpen(true);
  };

  const openEditModal = (p: ProductDTO) => {
    setForm({
      id: p.id,
      name: p.name,
      nameAr: p.translations?.ar?.name || "",
      nameEn: p.translations?.en?.name || "",
      slug: p.slug,
      brand: p.brand,
      sku: p.sku,
      categoryId: p.categoryId,
      subcategory: p.subcategory,
      price: String(p.price),
      compareAtPrice: p.compareAtPrice ? String(p.compareAtPrice) : "",
      stock: String(p.stock),
      shortDesc: p.shortDesc,
      shortDescAr: p.translations?.ar?.shortDesc || "",
      shortDescEn: p.translations?.en?.shortDesc || "",
      description: p.description,
      descriptionAr: p.translations?.ar?.description || "",
      descriptionEn: p.translations?.en?.description || "",
      materials: p.materials,
      dimensions: p.dimensions,
      shippingInfo: p.shippingInfo,
      warranty: p.warranty,
      isFeatured: p.isFeatured,
      isBestSeller: p.isBestSeller,
      isNew: p.isNew,
      isActive: p.isActive,
    });
    setImages(p.images || []);
    setImageUrlInput("");
    setVariants(
      (p.variants || []).map((v) => ({
        name: v.name,
        finishHex: v.finishHex || "#D6CFC7",
        size: v.size || "",
        sku: v.sku || "",
        price: v.price !== null && v.price !== undefined ? String(v.price) : "",
        stock: String(v.stock ?? 10),
      }))
    );
    setModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Échec de l'envoi de l'image");
      } else {
        setImages((prev) => [...prev, data.url]);
      }
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const addImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setImages((prev) => [...prev, imageUrlInput.trim()]);
    setImageUrlInput("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : null,
        stock: Number(form.stock) || 0,
        images,
        variants: variants.filter((v) => v.name.trim().length > 0),
        translations: {
          ar: {
            name: form.nameAr,
            shortDesc: form.shortDescAr,
            description: form.descriptionAr,
          },
          en: {
            name: form.nameEn,
            shortDesc: form.shortDescEn,
            description: form.descriptionEn,
          },
        },
      };

      const isEdit = Boolean(form.id);
      const url = isEdit ? `/api/admin/products/${form.id}` : "/api/admin/products";
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Impossible d'enregistrer le produit");
        return;
      }

      if (isEdit) {
        setProducts((prev) => prev.map((p) => (p.id === data.product.id ? data.product : p)));
        notify(`« ${data.product.name} » mis à jour`);
      } else {
        setProducts((prev) => [data.product, ...prev]);
        notify(`« ${data.product.name} » ajouté au catalogue`);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p: ProductDTO) => {
    if (!confirm(`Supprimer définitivement « ${p.name} » ? Cette action est irréversible.`)) return;
    const res = await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((item) => item.id !== p.id));
      notify(`« ${p.name} » supprimé`);
    } else {
      alert("Impossible de supprimer ce produit.");
    }
  };

  const handleToggleActive = async (p: ProductDTO) => {
    const res = await fetch(`/api/admin/products/${p.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !p.isActive }),
    });
    if (res.ok) {
      const data = await res.json();
      setProducts((prev) => prev.map((item) => (item.id === p.id ? data.product : item)));
      notify(`« ${p.name} » est maintenant ${data.product.isActive ? "visible" : "masqué"}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B68D4C] font-semibold">
            Gestion du Catalogue
          </p>
          <h1 className="font-editorial text-4xl font-normal text-[#161412] mt-1">
            Produits ({products.length})
          </h1>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#161412] hover:bg-[#2C2722] text-white text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Nouveau Produit</span>
        </button>
      </div>

      {statusMessage && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl p-4 border border-[#E7E1D8] flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8E867C] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom, SKU ou maison..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm focus:outline-none focus:border-[#B68D4C]"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-sm font-medium focus:outline-none focus:border-[#B68D4C]"
        >
          <option value="all">Tous les Univers</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-[#E7E1D8] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E7E1D8] bg-[#FAF8F5] text-[11px] uppercase tracking-[0.16em] text-[#6E6860]">
                <th className="py-3.5 px-5 font-semibold">Pièce</th>
                <th className="py-3.5 px-4 font-semibold">Univers</th>
                <th className="py-3.5 px-4 font-semibold">Prix</th>
                <th className="py-3.5 px-4 font-semibold">Stock</th>
                <th className="py-3.5 px-4 font-semibold">Statut</th>
                <th className="py-3.5 px-5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EFE9] text-sm">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-[#FAF8F5]/70 transition-colors">
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={p.images?.[0] || "/images/hero-living.jpg"}
                        alt={p.name}
                        className="w-12 h-14 rounded-xl object-cover bg-[#F2EFE9] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-[#161412] truncate max-w-[260px]">
                          {p.name}
                        </p>
                        <p className="text-xs text-[#6E6860]">
                          {p.brand} · <span className="font-mono">{p.sku}</span>
                          {p.variants.length > 0 && ` · ${p.variants.length} options`}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#4A453E]">{p.categoryName || "—"}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-[#161412]">
                      {formatPrice(p.price, currencySymbol)}
                    </p>
                    {p.compareAtPrice && (
                      <p className="text-xs text-[#9B9389] line-through">
                        {formatPrice(p.compareAtPrice, currencySymbol)}
                      </p>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        p.stock <= 5
                          ? "bg-amber-100 text-amber-800"
                          : "bg-stone-100 text-stone-700"
                      }`}
                    >
                      {p.stock}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                          p.isActive
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-stone-200 text-stone-600"
                        }`}
                      >
                        {p.isActive ? "En ligne" : "Masqué"}
                      </span>
                      {p.isFeatured && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#B68D4C]/18 text-[#8C682B]">
                          Vedette
                        </span>
                      )}
                      {p.isBestSeller && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#161412] text-white">
                          Best
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleToggleActive(p)}
                        title={p.isActive ? "Masquer" : "Publier"}
                        className="p-2 rounded-lg hover:bg-[#F2EFE9] text-[#6E6860] hover:text-[#161412] cursor-pointer"
                      >
                        {p.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(p)}
                        title="Modifier"
                        className="p-2 rounded-lg hover:bg-[#F2EFE9] text-[#161412] hover:text-[#B68D4C] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p)}
                        title="Supprimer"
                        className="p-2 rounded-lg hover:bg-red-50 text-[#6E6860] hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-[#6E6860]">
                    Aucun produit ne correspond à votre recherche.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#161412]/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div className="w-full max-w-4xl bg-[#FAF8F5] rounded-3xl shadow-2xl border border-[#E7E1D8] max-h-[92vh] flex flex-col overflow-hidden">
            <div className="px-6 py-5 bg-white border-b border-[#E7E1D8] flex items-center justify-between">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#161412]">
                  {form.id ? "Modifier la Pièce" : "Ajouter un Nouveau Produit"}
                </h2>
                <p className="text-xs text-[#6E6860]">
                  Les modifications sont publiées immédiatement sur EPIC Maroc.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full hover:bg-[#F2EFE9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Nom du Produit *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="ex. Meuble Vasque Arlo 120 cm en Chêne Massif"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Maison / Marque
                  </label>
                  <input
                    type="text"
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Référence SKU
                  </label>
                  <input
                    type="text"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    placeholder="Généré automatiquement si vide"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Univers / Catégorie *
                  </label>
                  <select
                    required
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Sous-catégorie
                  </label>
                  <input
                    type="text"
                    value={form.subcategory}
                    onChange={(e) => setForm({ ...form, subcategory: e.target.value })}
                    placeholder="ex. Meubles Vasques"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Prix de Vente ({currencySymbol}) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                      Prix Barré
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={form.compareAtPrice}
                      onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })}
                      placeholder="Optionnel"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                      Stock
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={form.stock}
                      onChange={(e) => setForm({ ...form, stock: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Images */}
              <div className="p-5 rounded-2xl bg-white border border-[#E7E1D8] space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#161412]">
                    Photos du Produit
                  </p>
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#161412] text-white text-xs font-semibold cursor-pointer hover:bg-[#2C2722]">
                    {uploading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>{uploading ? "Envoi..." : "Importer Fichier"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    placeholder="Ou coller une URL d'image (/images/... ou https://...)"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
                  />
                  <button
                    type="button"
                    onClick={addImageUrl}
                    className="px-4 py-2 rounded-xl bg-[#F2EFE9] hover:bg-[#E7E1D8] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Ajouter URL</span>
                  </button>
                </div>

                {images.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 pt-2">
                    {images.map((url, idx) => (
                      <div key={url + idx} className="relative group aspect-square rounded-xl overflow-hidden bg-[#F2EFE9] border border-[#E7E1D8]">
                        <img src={url} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center opacity-90 hover:opacity-100 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                        {idx === 0 && (
                          <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-[#161412]/80 text-white text-[9px] uppercase">
                            Principale
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Variantes */}
              <div className="p-5 rounded-2xl bg-white border border-[#E7E1D8] space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#161412]">
                    Finitions / Tailles / Variantes ({variants.length})
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setVariants((prev) => [
                        ...prev,
                        { name: "", finishHex: "#D4B895", size: "", sku: "", price: "", stock: "10" },
                      ])
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F2EFE9] hover:bg-[#E7E1D8] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Ajouter Option</span>
                  </button>
                </div>

                {variants.map((v, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-12 gap-2 items-center p-3 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8]"
                  >
                    <input
                      type="color"
                      value={v.finishHex}
                      onChange={(e) =>
                        setVariants((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, finishHex: e.target.value } : item))
                        )
                      }
                      title="Couleur"
                      className="col-span-2 sm:col-span-1 h-9 w-full rounded cursor-pointer border border-[#E7E1D8]"
                    />
                    <input
                      type="text"
                      value={v.name}
                      onChange={(e) =>
                        setVariants((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, name: e.target.value } : item))
                        )
                      }
                      placeholder="Nom (ex. 105 cm Chêne Blanc)"
                      className="col-span-10 sm:col-span-4 px-3 py-2 rounded-lg bg-white border border-[#E7E1D8] text-xs"
                    />
                    <input
                      type="text"
                      value={v.sku}
                      onChange={(e) =>
                        setVariants((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, sku: e.target.value } : item))
                        )
                      }
                      placeholder="SKU Variante"
                      className="col-span-5 sm:col-span-3 px-3 py-2 rounded-lg bg-white border border-[#E7E1D8] text-xs font-mono"
                    />
                    <input
                      type="number"
                      step="0.01"
                      value={v.price}
                      onChange={(e) =>
                        setVariants((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, price: e.target.value } : item))
                        )
                      }
                      placeholder="Prix spécifique"
                      className="col-span-5 sm:col-span-3 px-3 py-2 rounded-lg bg-white border border-[#E7E1D8] text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setVariants((prev) => prev.filter((_, i) => i !== idx))}
                      className="col-span-2 sm:col-span-1 p-2 text-[#6E6860] hover:text-red-600 cursor-pointer flex justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Résumé Court
                  </label>
                  <input
                    type="text"
                    value={form.shortDesc}
                    onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                    Description Complète
                  </label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                      Matériaux
                    </label>
                    <input
                      type="text"
                      value={form.materials}
                      onChange={(e) => setForm({ ...form, materials: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#6E6860] mb-1">
                      Dimensions
                    </label>
                    <input
                      type="text"
                      value={form.dimensions}
                      onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E7E1D8] text-sm"
                    />
                  </div>
                </div>

                {/* Real Multilingual Translations Editor (Arabic & English) */}
                <details className="p-4 rounded-2xl bg-white border border-[#E7E1D8]">
                  <summary className="text-xs font-semibold uppercase tracking-wider text-[#161412] cursor-pointer">
                    Traductions Produit — العربية & English (Optionnel)
                  </summary>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2.5">
                      <p className="text-[11px] font-semibold text-[#B68D4C]">العربية (Arabic)</p>
                      <input
                        type="text"
                        dir="rtl"
                        value={form.nameAr}
                        onChange={(e) => setForm({ ...form, nameAr: e.target.value })}
                        placeholder="اسم المنتج بالعربية"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
                      />
                      <input
                        type="text"
                        dir="rtl"
                        value={form.shortDescAr}
                        onChange={(e) => setForm({ ...form, shortDescAr: e.target.value })}
                        placeholder="وصف مختصر بالعربية"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
                      />
                      <textarea
                        rows={2}
                        dir="rtl"
                        value={form.descriptionAr}
                        onChange={(e) => setForm({ ...form, descriptionAr: e.target.value })}
                        placeholder="الوصف الكامل بالعربية"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
                      />
                    </div>
                    <div className="space-y-2.5">
                      <p className="text-[11px] font-semibold text-[#B68D4C]">English</p>
                      <input
                        type="text"
                        value={form.nameEn}
                        onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
                        placeholder="Product Name in English"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
                      />
                      <input
                        type="text"
                        value={form.shortDescEn}
                        onChange={(e) => setForm({ ...form, shortDescEn: e.target.value })}
                        placeholder="Short Description in English"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
                      />
                      <textarea
                        rows={2}
                        value={form.descriptionEn}
                        onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })}
                        placeholder="Full Description in English"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E1D8] text-xs"
                      />
                    </div>
                  </div>
                </details>
              </div>

              <div className="flex flex-wrap gap-5 pt-2">
                {[
                  { key: "isActive", label: "Visible en boutique" },
                  { key: "isFeatured", label: "Produit Vedette" },
                  { key: "isBestSeller", label: "Best-Seller" },
                  { key: "isNew", label: "Badge Nouveauté" },
                ].map((flag) => (
                  <label key={flag.key} className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(form[flag.key as keyof typeof form])}
                      onChange={(e) => setForm({ ...form, [flag.key]: e.target.checked })}
                      className="w-4 h-4 accent-[#161412]"
                    />
                    <span>{flag.label}</span>
                  </label>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E7E1D8] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-3 rounded-full border border-[#D8D0C5] text-xs uppercase tracking-wider font-semibold cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-8 py-3 rounded-full bg-[#161412] hover:bg-[#2C2722] text-white text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer disabled:opacity-60"
                >
                  {saving ? "Enregistrement..." : form.id ? "Enregistrer" : "Publier le Produit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
