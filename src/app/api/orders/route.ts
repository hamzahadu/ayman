import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/catalog";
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

    const subtotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
    const savings = items.reduce((sum, item) => {
      if (item.compareAtPrice && Number(item.compareAtPrice) > Number(item.price)) {
        return sum + (Number(item.compareAtPrice) - Number(item.price)) * Number(item.quantity);
      }
      return sum;
    }, 0);

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    const orderNumber = `EP-${year}-${randomCode}`;

    const customerName = String(body.customerName || "").trim();
    const customerPhone = String(body.customerPhone || "").trim();
    const customerCity = String(body.customerCity || "").trim();
    const customerAddress = String(body.customerAddress || "").trim();
    const notes = String(body.notes || "").trim();

    const locale = body.locale === "ar" || body.locale === "en" ? body.locale : "fr";

    const whatsappMessage = buildWhatsAppOrderMessage({
      orderNumber,
      locale,
      items,
      customerName,
      customerPhone,
      customerCity,
      customerAddress,
      notes,
      settings,
    });

    const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, whatsappMessage);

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
        paymentMethod: "WHATSAPP_CONCIERGE",
        paymentStatus: "PENDING_WHATSAPP",
        whatsappMessage,
      },
    });

    return NextResponse.json({
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        total: order.total,
      },
      whatsappMessage,
      whatsappUrl,
    });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json({ error: "Failed to create WhatsApp order" }, { status: 500 });
  }
}
