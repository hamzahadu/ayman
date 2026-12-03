"use client";

import React from "react";
import { CategoryDTO, ProductDTO } from "@/lib/types";
import { ClarisCollectionExperience } from "./ClarisCollectionExperience";

export function HomeClient({
  categories,
  products,
}: {
  categories: CategoryDTO[];
  products: ProductDTO[];
}) {
  return (
    <ClarisCollectionExperience
      categories={categories}
      products={products}
      initialCategorySlug="all"
      isLandingPage={true}
    />
  );
}
