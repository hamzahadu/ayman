import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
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

    const expectedEmail = settings.adminEmail.toLowerCase();
    const emailMatches =
      email === expectedEmail ||
      (expectedEmail === "ayman@noor.ma" && email === "ayman@epic.ma");

    if (
      !emailMatches ||
      !verifyPassword(password, settings.adminPasswordHash)
    ) {
      return NextResponse.json({ error: "Identifiants invalides." }, { status: 401 });
    }

    const token = createSessionToken(settings.adminEmail);
    const response = NextResponse.json({
      success: true,
      admin: { email: settings.adminEmail },
    });

    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("POST /api/admin/auth/login error:", error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
