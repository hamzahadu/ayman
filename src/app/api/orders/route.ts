import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/catalog";
import { getDemoStore } from "@/lib/demo-store";
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { CartItem } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const items: CartItem[] = Array.isArray(body.items) ? body.items : [];

    if (items.length === 0) {
      return NextResponse.json({ error: "Votre panier ne peut pas être vide." }, { status: 400 });
    }

    const settings = await getSiteSettings(false);

    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity),
      0
    );
    const savings = items.reduce((sum, item) => {
      if (item.compareAtPrice && Number(item.compareAtPrice) > Number(item.price)) {
        return sum + (Number(item.compareAtPrice) - Number(item.price)) * Number(item.quantity);
      }
      return sum;
    }, 0);

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    const orderNumber = `NOOR-${year}-${randomCode}`;

    const customerName = String(body.customerName || "").trim();
    const customerPhone = String(body.customerPhone || "").trim();
    const customerCity = String(body.customerCity || "").trim();
    const customerAddress = String(body.customerAddress || "").trim();
    const notes = String(body.notes || "").trim();

    const paymentMethod =
      body.paymentMethod === "CASH_ON_DELIVERY"
        ? "CASH_ON_DELIVERY"
        : "WHATSAPP_CONCIERGE";
    const paymentStatus =
      paymentMethod === "CASH_ON_DELIVERY" ? "PAY_ON_DELIVERY" : "PENDING_WHATSAPP";

    const locale = body.locale === "ar" || body.locale === "en" ? body.locale : "fr";

    const whatsappMessage = buildWhatsAppOrderMessage({
      orderNumber,
      locale,
      items,
      customerName,
      customerPhone,
      customerCity,
      customerAddress,
      notes:
        paymentMethod === "CASH_ON_DELIVERY"
          ? `[PAIEMENT À LA LIVRAISON] ${notes}`.trim()
          : notes,
      settings,
    });

    const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, whatsappMessage);

    let createdId = `ord-${Date.now()}-${randomCode}`;

    if (process.env.DATABASE_URL) {
      try {
        const order = await prisma.whatsAppOrder.create({
          data: {
            orderNumber,
            customerName,
            customerPhone,
            customerCity,
            customerAddress,
            notes,
            itemsJson: JSON.stringify(items),
            subtotal,
            savings,
            total: subtotal,
            currencySymbol: settings.currencySymbol,
            status: "NEW",
            paymentMethod,
            paymentStatus,
            whatsappMessage,
          },
        });
        createdId = order.id;
      } catch {
        // Fallback to live demo store if DB is unavailable
        const store = getDemoStore();
        store.orders.unshift({
          id: createdId,
          orderNumber,
          customerName,
          customerPhone,
          customerCity,
          customerAddress,
          notes,
          items,
          subtotal,
          savings,
          total: subtotal,
          currencySymbol: settings.currencySymbol,
          status: "NEW",
          paymentMethod,
          paymentStatus,
          whatsappMessage,
          createdAt: new Date().toISOString(),
        });
      }
    } else {
      const store = getDemoStore();
      store.orders.unshift({
        id: createdId,
        orderNumber,
        customerName,
        customerPhone,
        customerCity,
        customerAddress,
        notes,
        items,
        subtotal,
        savings,
        total: subtotal,
        currencySymbol: settings.currencySymbol,
        status: "NEW",
        paymentMethod,
        paymentStatus,
        whatsappMessage,
        createdAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      order: {
        id: createdId,
        orderNumber,
        total: subtotal,
        paymentMethod,
      },
      whatsappMessage,
      whatsappUrl,
    });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
