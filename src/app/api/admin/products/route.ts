import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { mapProductToDTO } from "@/lib/catalog";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const products = await prisma.product.findMany({
      include: {
        category: { select: { name: true, slug: true } },
        variants: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ products: products.map(mapProductToDTO) });
  } catch (error) {
    console.error("GET /api/admin/products error:", error);
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const categoryId = String(body.categoryId || "").trim();
    const price = Number(body.price);

    if (!name || !categoryId || Number.isNaN(price) || price < 0) {
      return NextResponse.json(
        { error: "Product name, category, and valid price are required." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(body.slug || name) || `product-${Date.now()}`;
    const existingSlug = await prisma.product.findUnique({ where: { slug: baseSlug } });
    const slug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const rawSku = String(body.sku || "").trim() || `EPC-${Date.now().toString().slice(-6)}`;
    const existingSku = await prisma.product.findUnique({ where: { sku: rawSku } });
    const sku = existingSku ? `${rawSku}-${Math.floor(10 + Math.random() * 89)}` : rawSku;

    const images: string[] = Array.isArray(body.images)
      ? body.images.filter((u: unknown) => typeof u === "string" && u.trim().length > 0)
      : [];

    const variants = Array.isArray(body.variants)
      ? body.variants
          .filter((v: { name?: string }) => v && String(v.name || "").trim())
          .map(
            (v: {
              name: string;
              finishHex?: string;
              size?: string;
              sku?: string;
              price?: number | string | null;
              stock?: number | string;
              image?: string;
            }) => ({
              name: String(v.name).trim(),
              finishHex: String(v.finishHex || "#D6CFC7").trim(),
              size: String(v.size || "").trim(),
              sku: String(v.sku || "").trim(),
              price:
                v.price !== undefined && v.price !== null && v.price !== ""
                  ? Number(v.price)
                  : null,
              stock: Number(v.stock ?? 10) || 0,
              image: String(v.image || "").trim(),
            })
          )
      : [];

    const created = await prisma.product.create({
      data: {
        name,
        slug,
        brand: String(body.brand || "ATELIER HAUM").trim(),
        sku,
        shortDesc: String(body.shortDesc || "").trim(),
        description: String(body.description || "").trim(),
        price,
        compareAtPrice:
          body.compareAtPrice !== undefined &&
          body.compareAtPrice !== null &&
          body.compareAtPrice !== ""
            ? Number(body.compareAtPrice)
            : null,
        categoryId,
        subcategory: String(body.subcategory || "").trim(),
        images: JSON.stringify(images),
        materials: String(body.materials || "").trim(),
        dimensions: String(body.dimensions || "").trim(),
        shippingInfo: String(
          body.shippingInfo || "White-Glove Freight Delivery · 7–14 Business Days"
        ).trim(),
        warranty: String(
          body.warranty || "Garantie Artisanale & Architecturale 5 Ans"
        ).trim(),
        translationsJson: JSON.stringify(
          body.translations && typeof body.translations === "object" ? body.translations : {}
        ),
        stock: Number(body.stock ?? 10) || 0,
        rating: Number(body.rating ?? 4.9) || 4.9,
        reviewCount: Number(body.reviewCount ?? 12) || 0,
        isFeatured: Boolean(body.isFeatured),
        isBestSeller: Boolean(body.isBestSeller),
        isNew: Boolean(body.isNew),
        isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
        variants: variants.length > 0 ? { create: variants } : undefined,
      },
      include: {
        category: { select: { name: true, slug: true } },
        variants: true,
      },
    });

    return NextResponse.json({ product: mapProductToDTO(created) }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/products error:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
