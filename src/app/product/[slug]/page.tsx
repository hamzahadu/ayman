import React from "react";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/lib/catalog";
import { ProductDetailClient } from "@/components/store/ProductDetailClient";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const allProducts = await getProducts({ onlyActive: true, limit: 12 });
  const related = allProducts
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (a.categoryId === product.categoryId ? -1 : b.categoryId === product.categoryId ? 1 : 0))
    .slice(0, 4);

  return <ProductDetailClient product={product} relatedProducts={related} />;
}
