import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/catalog";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categorySlug = searchParams.get("category") || undefined;
    const search = searchParams.get("q") || undefined;
    const featured = searchParams.get("featured") === "true" ? true : undefined;
    const bestSeller = searchParams.get("bestSeller") === "true" ? true : undefined;
    const limitParam = searchParams.get("limit");
    const limit = limitParam ? Math.min(Number(limitParam) || 50, 100) : undefined;

    const products = await getProducts({
      onlyActive: true,
      categorySlug,
      search,
      featured,
      bestSeller,
      limit,
    });

    return NextResponse.json({ products });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
  }
}
