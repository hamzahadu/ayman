import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { getDemoStore } from "@/lib/demo-store";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (process.env.DATABASE_URL) {
    try {
      const orders = await prisma.whatsAppOrder.findMany({
        orderBy: { createdAt: "desc" },
      });

      return NextResponse.json({
        orders: orders.map((o) => ({
          ...o,
          items: JSON.parse(o.itemsJson || "[]"),
          createdAt: o.createdAt.toISOString(),
        })),
      });
    } catch (error) {
      console.warn("GET /api/admin/orders falling back to demo store:", error);
    }
  }

  return NextResponse.json({ orders: getDemoStore().orders });
}
