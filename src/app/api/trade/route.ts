import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const fullName = String(body.fullName || "").trim();
    const company = String(body.company || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const role = String(body.role || "Architecte d'Intérieur").trim();
    const projectNotes = String(body.projectNotes || "").trim();

    if (!fullName || !company || !email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Le nom complet, le cabinet/société et un e-mail valide sont requis." },
        { status: 400 }
      );
    }

    const application = await prisma.tradeApplication.create({
      data: { fullName, company, email, phone, role, projectNotes },
    });

    return NextResponse.json({
      success: true,
      id: application.id,
      message: "Votre demande d'adhésion au Programme Pro EPIC a bien été transmise à Ayman.",
    });
  } catch (error) {
    console.error("POST /api/trade error:", error);
    return NextResponse.json({ error: "Failed to submit trade application" }, { status: 500 });
  }
}
