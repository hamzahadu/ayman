import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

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
    await prisma.category.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/admin/categories/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete category" }, { status: 500 });
  }
}
