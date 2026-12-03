import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { mapProductToDTO } from "@/lib/catalog";
import { getDemoStore } from "@/lib/demo-store";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (process.env.DATABASE_URL) {
    try {
      const product = await prisma.product.findUnique({
        where: { id },
        include: {
          category: { select: { name: true, slug: true } },
          variants: true,
        },
      });

      if (product) {
        return NextResponse.json({ product: mapProductToDTO(product) });
      }
    } catch (dbErr) {
      console.warn("GET /api/admin/products/[id] falling back to demo store:", dbErr);
    }
  }

  const demoProduct = getDemoStore().products.find((p) => p.id === id);
  if (!demoProduct) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  return NextResponse.json({ product: demoProduct });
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

    if (process.env.DATABASE_URL) {
      try {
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
      } catch (dbErr) {
        console.warn("PUT /api/admin/products/[id] falling back to demo store:", dbErr);
      }
    }

    const store = getDemoStore();
    const target = store.products.find((p) => p.id === id);
    if (!target) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    if (body.name !== undefined) target.name = String(body.name).trim();
    if (body.slug !== undefined) target.slug = String(body.slug).trim();
    if (body.brand !== undefined) target.brand = String(body.brand).trim();
    if (body.sku !== undefined) target.sku = String(body.sku).trim();
    if (body.shortDesc !== undefined) target.shortDesc = String(body.shortDesc).trim();
    if (body.description !== undefined) target.description = String(body.description).trim();
    if (body.price !== undefined) target.price = Number(body.price);
    if (body.compareAtPrice === "" || body.compareAtPrice === null) {
      target.compareAtPrice = null;
    } else if (body.compareAtPrice !== undefined) {
      target.compareAtPrice = Number(body.compareAtPrice);
    }
    if (body.categoryId) {
      target.categoryId = body.categoryId;
      const cat = store.categories.find((c) => c.id === body.categoryId);
      if (cat) {
        target.categoryName = cat.name;
        target.categorySlug = cat.slug;
      }
    }
    if (body.subcategory !== undefined) target.subcategory = String(body.subcategory).trim();
    if (Array.isArray(body.images)) {
      target.images = body.images.filter((u: unknown) => typeof u === "string" && u.trim().length > 0);
    }
    if (body.materials !== undefined) target.materials = String(body.materials).trim();
    if (body.dimensions !== undefined) target.dimensions = String(body.dimensions).trim();
    if (body.shippingInfo !== undefined) target.shippingInfo = String(body.shippingInfo).trim();
    if (body.warranty !== undefined) target.warranty = String(body.warranty).trim();
    if (body.stock !== undefined) target.stock = Number(body.stock);
    if (body.isFeatured !== undefined) target.isFeatured = Boolean(body.isFeatured);
    if (body.isBestSeller !== undefined) target.isBestSeller = Boolean(body.isBestSeller);
    if (body.isNew !== undefined) target.isNew = Boolean(body.isNew);
    if (body.isActive !== undefined) target.isActive = Boolean(body.isActive);
    if (Array.isArray(body.variants)) {
      target.variants = body.variants
        .filter((v: { name?: string }) => v && String(v.name || "").trim())
        .map(
          (
            v: {
              name: string;
              finishHex?: string;
              size?: string;
              sku?: string;
              price?: number | string | null;
              stock?: number | string;
              image?: string;
            },
            idx: number
          ) => ({
            id: `${id}-v-${idx}`,
            productId: id,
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
        );
    }
    return NextResponse.json({ product: target });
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
    if (process.env.DATABASE_URL) {
      try {
        await prisma.product.delete({ where: { id } });
        return NextResponse.json({ success: true });
      } catch (dbErr) {
        console.warn("DELETE /api/admin/products/[id] falling back to demo store:", dbErr);
      }
    }

    const store = getDemoStore();
    const idx = store.products.findIndex((p) => p.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    store.products.splice(idx, 1);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/admin/products/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
