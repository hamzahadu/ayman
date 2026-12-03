import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getDemoStore } from "@/lib/demo-store";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "L'adresse e-mail et le mot de passe sont requis." },
        { status: 400 }
      );
    }

    let adminEmail = "ayman@noor.ma";
    let adminPasswordHash: string | null = null;

    if (process.env.DATABASE_URL) {
      try {
        let settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
        if (!settings) {
          settings = await prisma.siteSettings.create({
            data: {
              id: "default",
              adminEmail: "ayman@epic.ma",
              adminPasswordHash: hashPassword("epic2026"),
            },
          });
        } else if (!settings.adminPasswordHash) {
          settings = await prisma.siteSettings.update({
            where: { id: "default" },
            data: { adminPasswordHash: hashPassword("epic2026") },
          });
        }
        adminEmail = settings.adminEmail;
        adminPasswordHash = settings.adminPasswordHash;
      } catch {
        const demo = getDemoStore();
        adminEmail = demo.settings.adminEmail || "ayman@noor.ma";
        adminPasswordHash = hashPassword("epic2026");
      }
    } else {
      const demo = getDemoStore();
      adminEmail = demo.settings.adminEmail || "ayman@noor.ma";
      adminPasswordHash = hashPassword("epic2026");
    }

    const expectedEmail = adminEmail.toLowerCase();
    const emailMatches =
      email === expectedEmail ||
      (expectedEmail === "ayman@noor.ma" && email === "ayman@epic.ma") ||
      (expectedEmail === "ayman@epic.ma" && email === "ayman@noor.ma");

    const passwordMatches = adminPasswordHash
      ? verifyPassword(password, adminPasswordHash)
      : password === "epic2026";

    if (!emailMatches || !passwordMatches) {
      return NextResponse.json({ error: "Identifiants invalides." }, { status: 401 });
    }

    const token = createSessionToken(adminEmail);
    const response = NextResponse.json({
      success: true,
      admin: { email: adminEmail },
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("POST /api/admin/auth/login error:", error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
