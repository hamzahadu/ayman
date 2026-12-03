import { NextResponse } from "next/server";
import { getCategories } from "@/lib/catalog";

export async function GET() {
  try {
    const categories = await getCategories(true);
    return NextResponse.json({ categories });
  } catch (error) {
    console.error("GET /api/categories error:", error);
    return NextResponse.json({ error: "Failed to load categories" }, { status: 500 });
  }
}
