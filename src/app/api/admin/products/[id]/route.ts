import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { mapProductToDTO } from "@/lib/catalog";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: { select: { name: true, slug: true } },
      variants: true,
    },
  });

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ product: mapProductToDTO(product) });
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const images: string[] = Array.isArray(body.images)
      ? body.images.filter((u: unknown) => typeof u === "string" && u.trim().length > 0)
      : JSON.parse(existing.images || "[]");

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
      : null;

    if (variants !== null) {
      await prisma.productVariant.deleteMany({ where: { productId: id } });
    }

    const updated = await prisma.product.update({
      where: { id },
      data: {
        name: body.name !== undefined ? String(body.name).trim() : existing.name,
        slug: body.slug !== undefined ? String(body.slug).trim() : existing.slug,
        brand: body.brand !== undefined ? String(body.brand).trim() : existing.brand,
        sku: body.sku !== undefined ? String(body.sku).trim() : existing.sku,
        shortDesc:
          body.shortDesc !== undefined ? String(body.shortDesc).trim() : existing.shortDesc,
        description:
          body.description !== undefined ? String(body.description).trim() : existing.description,
        price: body.price !== undefined ? Number(body.price) : existing.price,
        compareAtPrice:
          body.compareAtPrice === "" || body.compareAtPrice === null
            ? null
            : body.compareAtPrice !== undefined
              ? Number(body.compareAtPrice)
              : existing.compareAtPrice,
        categoryId: body.categoryId || existing.categoryId,
        subcategory:
          body.subcategory !== undefined ? String(body.subcategory).trim() : existing.subcategory,
        images: JSON.stringify(images),
        materials:
          body.materials !== undefined ? String(body.materials).trim() : existing.materials,
        dimensions:
          body.dimensions !== undefined ? String(body.dimensions).trim() : existing.dimensions,
        shippingInfo:
          body.shippingInfo !== undefined
            ? String(body.shippingInfo).trim()
            : existing.shippingInfo,
        warranty: body.warranty !== undefined ? String(body.warranty).trim() : existing.warranty,
        translationsJson:
          body.translations && typeof body.translations === "object"
            ? JSON.stringify(body.translations)
            : existing.translationsJson,
        stock: body.stock !== undefined ? Number(body.stock) : existing.stock,
        isFeatured: body.isFeatured !== undefined ? Boolean(body.isFeatured) : existing.isFeatured,
        isBestSeller:
          body.isBestSeller !== undefined ? Boolean(body.isBestSeller) : existing.isBestSeller,
        isNew: body.isNew !== undefined ? Boolean(body.isNew) : existing.isNew,
        isActive: body.isActive !== undefined ? Boolean(body.isActive) : existing.isActive,
        variants: variants && variants.length > 0 ? { create: variants } : undefined,
      },
      include: {
        category: { select: { name: true, slug: true } },
        variants: true,
      },
    });

    return NextResponse.json({ product: mapProductToDTO(updated) });
  } catch (error) {
    console.error("PUT /api/admin/products/[id] error:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/admin/products/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
