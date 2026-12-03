import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { getCategories } from "@/lib/catalog";
import { getDemoStore } from "@/lib/demo-store";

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
  const categories = await getCategories(false);
  return NextResponse.json({ categories });
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json({ error: "Category name is required" }, { status: 400 });
    }

    const baseSlug = slugify(body.slug || name) || `category-${Date.now()}`;
    const subcategories = Array.isArray(body.subcategories)
      ? body.subcategories.map((s: unknown) => String(s).trim()).filter(Boolean)
      : [];
    const translations =
      body.translations && typeof body.translations === "object" ? body.translations : {};

    if (process.env.DATABASE_URL) {
      try {
        const existing = await prisma.category.findUnique({ where: { slug: baseSlug } });
        const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-3)}` : baseSlug;

        const category = await prisma.category.create({
          data: {
            name,
            slug,
            description: String(body.description || "").trim(),
            image: String(body.image || "").trim(),
            heroImage: String(body.heroImage || "").trim(),
            subcategoriesJson: JSON.stringify(subcategories),
            translationsJson: JSON.stringify(translations),
            sortOrder: Number(body.sortOrder ?? 0) || 0,
            isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
          },
        });

        return NextResponse.json(
          {
            category: {
              ...category,
              subcategories,
              translations,
            },
          },
          { status: 201 }
        );
      } catch (dbErr) {
        console.warn("POST /api/admin/categories falling back to demo store:", dbErr);
      }
    }

    const store = getDemoStore();
    const slug = store.categories.some((c) => c.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-3)}`
      : baseSlug;
    const category = {
      id: `demo-cat-${Date.now()}`,
      name,
      slug,
      description: String(body.description || "").trim(),
      image: String(body.image || "").trim(),
      heroImage: String(body.heroImage || "").trim(),
      subcategories,
      translations,
      sortOrder: Number(body.sortOrder ?? 0) || 0,
      isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
      productCount: 0,
    };
    store.categories.push(category);
    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/categories error:", error);
    return NextResponse.json({ error: "Failed to create category" }, { status: 500 });
  }
}
