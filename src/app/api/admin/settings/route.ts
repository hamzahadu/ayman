import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession, hashPassword } from "@/lib/auth";
import { getSiteSettings } from "@/lib/catalog";
import { getDemoStore } from "@/lib/demo-store";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const settings = await getSiteSettings(true);
  return NextResponse.json({ settings });
}

export async function PUT(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    await getSiteSettings(true);

    const data: Record<string, unknown> = {};
    const stringFields = [
      "storeName",
      "ownerName",
      "tagline",
      "logoText",
      "logoImage",
      "defaultLanguage",
      "contactEmail",
      "contactPhone",
      "storeAddress",
      "supportHours",
      "announcementText",
      "announcementLink",
      "heroEyebrow",
      "heroHeadline",
      "heroSubheadline",
      "heroCtaText",
      "heroCtaLink",
      "heroSecondaryCtaText",
      "heroSecondaryCtaLink",
      "heroImage",
      "currencyCode",
      "currencySymbol",
      "whatsappNumber",
      "whatsappGreeting",
      "whatsappFooterNote",
      "checkoutMode",
      "instagramUrl",
      "pinterestUrl",
      "facebookUrl",
      "tiktokUrl",
      "themePreset",
      "adminEmail",
    ];

    for (const key of stringFields) {
      if (body[key] !== undefined) {
        data[key] = String(body[key]).trim();
      }
    }

    if (body.announcementEnabled !== undefined) {
      data.announcementEnabled = Boolean(body.announcementEnabled);
    }

    if (body.freeShippingThreshold !== undefined) {
      data.freeShippingThreshold = Number(body.freeShippingThreshold) || 0;
    }

    if (body.themeColors && typeof body.themeColors === "object") {
      data.themeColorsJson = JSON.stringify(body.themeColors);
    }

    if (Array.isArray(body.sections)) {
      data.sectionsJson = JSON.stringify(body.sections);
    }

    if (body.content && typeof body.content === "object") {
      data.contentJson = JSON.stringify(body.content);
    }

    if (body.newPassword && String(body.newPassword).trim().length >= 6) {
      data.adminPasswordHash = hashPassword(String(body.newPassword).trim());
    }

    if (process.env.DATABASE_URL) {
      try {
        await prisma.siteSettings.update({
          where: { id: "default" },
          data,
        });

        const updated = await getSiteSettings(true);
        return NextResponse.json({ settings: updated });
      } catch (dbErr) {
        console.warn("PUT /api/admin/settings falling back to demo store:", dbErr);
      }
    }

    const store = getDemoStore();
    const settingsRecord = store.settings as unknown as Record<string, unknown>;
    for (const key of stringFields) {
      if (body[key] !== undefined) {
        settingsRecord[key] = String(body[key]).trim();
      }
    }
    if (body.announcementEnabled !== undefined) {
      store.settings.announcementEnabled = Boolean(body.announcementEnabled);
    }
    if (body.freeShippingThreshold !== undefined) {
      store.settings.freeShippingThreshold = Number(body.freeShippingThreshold) || 0;
    }
    if (body.themeColors && typeof body.themeColors === "object") {
      store.settings.themeColors = body.themeColors;
    }
    if (Array.isArray(body.sections)) {
      store.settings.sections = body.sections;
    }
    if (body.content && typeof body.content === "object") {
      store.settings.content = body.content;
    }
    return NextResponse.json({ settings: store.settings });
  } catch (error) {
    console.error("PUT /api/admin/settings error:", error);
    return NextResponse.json({ error: "Failed to save settings" }, { status: 500 });
  }
}
