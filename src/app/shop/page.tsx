import React from "react";
import { getCategories, getProducts } from "@/lib/catalog";
import { CatalogClient } from "@/components/store/CatalogClient";

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; sale?: string; category?: string }>;
}) {
  const params = await searchParams;
  const [categories, products] = await Promise.all([
    getCategories(true),
    getProducts({ onlyActive: true }),
  ]);

  return (
    <CatalogClient
      products={products}
      categories={categories}
      initialCategorySlug={params.category || "all"}
      initialQuery={params.q || ""}
      initialSaleOnly={params.sale === "true"}
      pageTitle="La Collection Architecturale Complète"
      pageDescription="Explorez nos meubles vasques en bois massif, salons modulaires, tables en travertin et luminaires d'art. Composez votre panier et confirmez facilement sur WhatsApp avec Ayman."
      heroImage="/images/hero-living.jpg"
    />
  );
}
