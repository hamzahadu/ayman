"use client";

import React from "react";
import { CategoryDTO, ProductDTO } from "@/lib/types";
import { ClarisCollectionExperience } from "./ClarisCollectionExperience";

interface CatalogClientProps {
  products: ProductDTO[];
  categories: CategoryDTO[];
  initialCategorySlug?: string;
  initialQuery?: string;
  initialSaleOnly?: boolean;
  initialPage?: number;
  pageTitle?: string;
  pageDescription?: string;
  heroImage?: string;
}

export function CatalogClient({
  products,
  categories,
  initialCategorySlug = "all",
  initialQuery = "",
  initialSaleOnly = false,
  initialPage = 1,
}: CatalogClientProps) {
  return (
    <ClarisCollectionExperience
      categories={categories}
      products={products}
      initialCategorySlug={initialCategorySlug}
      initialQuery={initialQuery}
      initialSaleOnly={initialSaleOnly}
      initialPage={initialPage}
      isLandingPage={initialCategorySlug === "all" || initialCategorySlug === "led-mirrors"}
    />
  );
}
