import React from "react";
import { getCategories, getProducts } from "@/lib/catalog";
import { HomeClient } from "@/components/store/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, products] = await Promise.all([
    getCategories(true),
    getProducts({ onlyActive: true }),
  ]);

  return <HomeClient categories={categories} products={products} />;
}
