import React from "react";
import { notFound } from "next/navigation";
import { getCategories, getProducts } from "@/lib/catalog";
import { CatalogClient } from "@/components/store/CatalogClient";

export const dynamic = "force-dynamic";

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const parsedPage = sp.page ? Math.max(1, parseInt(sp.page, 10) || 1) : slug === "led-mirrors" ? 2 : 1;

  const [categories, allProducts] = await Promise.all([
    getCategories(true),
    getProducts({ onlyActive: true }),
  ]);

  if (slug === "led-mirrors" || slug === "all") {
    return (
      <CatalogClient
        products={allProducts}
        categories={categories}
        initialCategorySlug="all"
        initialQuery={sp.q || ""}
        initialPage={parsedPage}
      />
    );
  }

  const currentCategory = categories.find((c) => c.slug === slug);
  if (!currentCategory) {
    notFound();
  }

  return (
    <CatalogClient
      products={allProducts}
      categories={categories}
      initialCategorySlug={currentCategory.slug}
      initialQuery={sp.q || ""}
      initialPage={parsedPage}
      pageTitle={currentCategory.name}
      pageDescription={currentCategory.description}
      heroImage={currentCategory.heroImage || currentCategory.image}
    />
  );
}
