import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { getDemoStore } from "@/lib/demo-store";

export async function PATCH(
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
    const status = String(body.status || "").toUpperCase();
    const allowed = ["NEW", "CONTACTED", "CONFIRMED", "COMPLETED", "CANCELLED"];

    if (!allowed.includes(status)) {
      return NextResponse.json({ error: "Invalid order status" }, { status: 400 });
    }

    if (process.env.DATABASE_URL) {
      try {
        const updated = await prisma.whatsAppOrder.update({
          where: { id },
          data: { status },
        });

        return NextResponse.json({
          order: {
            ...updated,
            items: JSON.parse(updated.itemsJson || "[]"),
            createdAt: updated.createdAt.toISOString(),
          },
        });
      } catch (dbErr) {
        console.warn("PATCH /api/admin/orders/[id] falling back to demo store:", dbErr);
      }
    }

    const store = getDemoStore();
    const target = store.orders.find((o) => o.id === id);
    if (!target) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    target.status = status;
    return NextResponse.json({ order: target });
  } catch (error) {
    console.error("PATCH /api/admin/orders/[id] error:", error);
    return NextResponse.json({ error: "Failed to update order status" }, { status: 500 });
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
        await prisma.whatsAppOrder.delete({ where: { id } });
        return NextResponse.json({ success: true });
      } catch (dbErr) {
        console.warn("DELETE /api/admin/orders/[id] falling back to demo store:", dbErr);
      }
    }

    const store = getDemoStore();
    const idx = store.orders.findIndex((o) => o.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    store.orders.splice(idx, 1);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/admin/orders/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete order" }, { status: 500 });
  }
}
