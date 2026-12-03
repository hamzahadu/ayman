import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { getDemoStore } from "@/lib/demo-store";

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
    const subcategories = Array.isArray(body.subcategories)
      ? body.subcategories.map((s: unknown) => String(s).trim()).filter(Boolean)
      : undefined;
    const translations =
      body.translations && typeof body.translations === "object" ? body.translations : undefined;

    if (process.env.DATABASE_URL) {
      try {
        const updated = await prisma.category.update({
          where: { id },
          data: {
            name: body.name !== undefined ? String(body.name).trim() : undefined,
            slug: body.slug !== undefined ? String(body.slug).trim() : undefined,
            description:
              body.description !== undefined ? String(body.description).trim() : undefined,
            image: body.image !== undefined ? String(body.image).trim() : undefined,
            heroImage: body.heroImage !== undefined ? String(body.heroImage).trim() : undefined,
            subcategoriesJson: subcategories !== undefined ? JSON.stringify(subcategories) : undefined,
            translationsJson: translations !== undefined ? JSON.stringify(translations) : undefined,
            sortOrder: body.sortOrder !== undefined ? Number(body.sortOrder) : undefined,
            isActive: body.isActive !== undefined ? Boolean(body.isActive) : undefined,
          },
        });
        return NextResponse.json({
          category: {
            ...updated,
            subcategories: JSON.parse(updated.subcategoriesJson || "[]"),
            translations: JSON.parse(updated.translationsJson || "{}"),
          },
        });
      } catch (dbErr) {
        console.warn("PUT /api/admin/categories/[id] falling back to demo store:", dbErr);
      }
    }

    const store = getDemoStore();
    const target = store.categories.find((c) => c.id === id);
    if (!target) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }
    if (body.name !== undefined) target.name = String(body.name).trim();
    if (body.slug !== undefined) target.slug = String(body.slug).trim();
    if (body.description !== undefined) target.description = String(body.description).trim();
    if (body.image !== undefined) target.image = String(body.image).trim();
    if (body.heroImage !== undefined) target.heroImage = String(body.heroImage).trim();
    if (subcategories !== undefined) target.subcategories = subcategories;
    if (translations !== undefined) target.translations = translations;
    if (body.sortOrder !== undefined) target.sortOrder = Number(body.sortOrder);
    if (body.isActive !== undefined) target.isActive = Boolean(body.isActive);
    return NextResponse.json({ category: target });
  } catch (error) {
    console.error("PUT /api/admin/categories/[id] error:", error);
    return NextResponse.json({ error: "Failed to update category" }, { status: 500 });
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
        await prisma.category.delete({ where: { id } });
        return NextResponse.json({ success: true });
      } catch (dbErr) {
        console.warn("DELETE /api/admin/categories/[id] falling back to demo store:", dbErr);
      }
    }

    const store = getDemoStore();
    const idx = store.categories.findIndex((c) => c.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }
    store.categories.splice(idx, 1);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/admin/categories/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete category" }, { status: 500 });
  }
}
