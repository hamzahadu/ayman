import { NextResponse } from "next/server";
import { getSiteSettings } from "@/lib/catalog";

export async function GET() {
  try {
    const settings = await getSiteSettings(false);
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("GET /api/settings error:", error);
    return NextResponse.json({ error: "Failed to load settings" }, { status: 500 });
  }
}
