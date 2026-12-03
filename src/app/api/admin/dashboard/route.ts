import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [
      totalProducts,
      activeProducts,
      totalCategories,
      orders,
      subscribersCount,
      tradeCount,
      lowStockProducts,
      categoriesWithCounts,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { isActive: true } }),
      prisma.category.count(),
      prisma.whatsAppOrder.findMany({
        orderBy: { createdAt: "desc" },
        take: 10,
      }),
      prisma.newsletterSubscriber.count(),
      prisma.tradeApplication.count(),
      prisma.product.findMany({
        where: { stock: { lte: 5 } },
        orderBy: { stock: "asc" },
        take: 6,
        select: { id: true, name: true, sku: true, stock: true, price: true },
      }),
      prisma.category.findMany({
        orderBy: { sortOrder: "asc" },
        include: { _count: { select: { products: true } } },
      }),
    ]);

    const allOrdersStats = await prisma.whatsAppOrder.aggregate({
      _count: { id: true },
      _sum: { total: true },
    });

    const newOrdersCount = await prisma.whatsAppOrder.count({
      where: { status: "NEW" },
    });

    return NextResponse.json({
      stats: {
        totalProducts,
        activeProducts,
        totalCategories,
        totalOrders: allOrdersStats._count.id,
        newOrdersCount,
        totalInquiryValue: allOrdersStats._sum.total || 0,
        subscribersCount,
        tradeCount,
      },
      recentOrders: orders.map((o) => ({
        ...o,
        items: JSON.parse(o.itemsJson || "[]"),
        createdAt: o.createdAt.toISOString(),
      })),
      lowStockProducts,
      categoryBreakdown: categoriesWithCounts.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        count: c._count.products,
      })),
    });
  } catch (error) {
    console.error("GET /api/admin/dashboard error:", error);
    return NextResponse.json({ error: "Failed to load dashboard metrics" }, { status: 500 });
  }
}
