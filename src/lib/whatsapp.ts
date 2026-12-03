import { CartItem, SiteSettingsDTO, formatPrice } from "./types";
import { Locale } from "./i18n";

export interface WhatsAppCheckoutPayload {
  orderNumber?: string;
  locale?: Locale;
  items: CartItem[];
  customerName?: string;
  customerPhone?: string;
  customerCity?: string;
  customerAddress?: string;
  notes?: string;
  settings: Pick<
    SiteSettingsDTO,
    "storeName" | "ownerName" | "whatsappNumber" | "whatsappGreeting" | "whatsappFooterNote" | "currencySymbol"
  >;
}

export function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/[^\d]/g, "");
}

export function buildWhatsAppOrderMessage(payload: WhatsAppCheckoutPayload): string {
  const {
    orderNumber,
    locale = "fr",
    items,
    customerName,
    customerPhone,
    customerCity,
    customerAddress,
    notes,
    settings,
  } = payload;
  const sym = settings.currencySymbol || "MAD";
  const owner = settings.ownerName || "Ayman";

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const savings = items.reduce((sum, item) => {
    if (item.compareAtPrice && item.compareAtPrice > item.price) {
      return sum + (item.compareAtPrice - item.price) * item.quantity;
    }
    return sum;
  }, 0);

  const labels =
    locale === "ar"
      ? {
          greeting: `مرحباً ${owner} وفريق ${settings.storeName}! أرغب في تأكيد طلبي التالي من متجركم:`,
          ref: "رقم الطلب",
          store: "المتجر",
          summary: "ملخص السلة",
          brand: "العلامة",
          option: "الخيار / التشطيب",
          sku: "الرمز",
          qty: "الكمية",
          count: "عدد القطع",
          savings: "التوفير",
          total: "المجموع التقديري",
          client: "بيانات الزبون",
          name: "الاسم",
          phone: "الهاتف",
          city: "المدينة",
          address: "العنوان",
          notes: "ملاحظات",
          footer: "يرجى تأكيد التوفر ومدة التوصيل وطريقة الدفع. شكراً لكم!",
        }
      : locale === "en"
        ? {
            greeting: `Hello ${owner} & ${settings.storeName} Concierge! I would like to confirm the following order from your store:`,
            ref: "Order Reference",
            store: "Store",
            summary: "ORDER SUMMARY",
            brand: "Brand",
            option: "Finish / Option",
            sku: "SKU",
            qty: "Qty",
            count: "Items Count",
            savings: "Savings",
            total: "Estimated Total",
            client: "CLIENT DETAILS",
            name: "Name",
            phone: "Phone",
            city: "City",
            address: "Address",
            notes: "Notes",
            footer: "Please confirm availability, delivery schedule, and payment details. Thank you!",
          }
        : {
            greeting:
              settings.whatsappGreeting ||
              `Bonjour ${owner} & l'équipe ${settings.storeName} ! Je souhaite confirmer ma commande :`,
            ref: "Référence Commande",
            store: "Boutique",
            summary: "RÉCAPITULATIF DU PANIER",
            brand: "Maison",
            option: "Finition / Option",
            sku: "Réf. SKU",
            qty: "Qté",
            count: "Nombre d'articles",
            savings: "Économie réalisée",
            total: "Total estimé",
            client: "COORDONNÉES CLIENT",
            name: "Nom complet",
            phone: "Téléphone",
            city: "Ville",
            address: "Adresse",
            notes: "Notes",
            footer:
              settings.whatsappFooterNote ||
              "Merci de bien vouloir me confirmer la disponibilité et les délais de livraison.",
          };

  const lines: string[] = [];
  lines.push(labels.greeting);
  lines.push("");

  if (orderNumber) {
    lines.push(`*${labels.ref} :* ${orderNumber}`);
  }
  lines.push(`*${labels.store} :* ${settings.storeName}`);
  lines.push("────────────────────────");
  lines.push(`*${labels.summary}*`);
  lines.push("");

  items.forEach((item, index) => {
    const lineTotal = item.price * item.quantity;
    lines.push(`${index + 1}. *${item.name}*`);
    if (item.brand) lines.push(`   ${labels.brand}: ${item.brand}`);
    if (item.variantName) lines.push(`   ${labels.option}: ${item.variantName}`);
    lines.push(`   ${labels.sku}: ${item.sku}`);
    lines.push(
      `   ${labels.qty}: ${item.quantity} × ${formatPrice(item.price, sym)} = *${formatPrice(lineTotal, sym)}*`
    );
    lines.push("");
  });

  lines.push("────────────────────────");
  lines.push(`*${labels.count} :* ${items.reduce((acc, i) => acc + i.quantity, 0)}`);
  if (savings > 0) {
    lines.push(`*${labels.savings} :* -${formatPrice(savings, sym)}`);
  }
  lines.push(`*${labels.total} :* *${formatPrice(subtotal, sym)}*`);
  lines.push("────────────────────────");

  if (customerName || customerPhone || customerCity || customerAddress || notes) {
    lines.push(`*${labels.client}*`);
    if (customerName) lines.push(`${labels.name}: ${customerName}`);
    if (customerPhone) lines.push(`${labels.phone}: ${customerPhone}`);
    if (customerCity) lines.push(`${labels.city}: ${customerCity}`);
    if (customerAddress) lines.push(`${labels.address}: ${customerAddress}`);
    if (notes) lines.push(`${labels.notes}: ${notes}`);
    lines.push("────────────────────────");
  }

  lines.push(labels.footer);
  return lines.join("\n");
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanPhone = sanitizePhoneNumber(phoneNumber);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildSingleProductWhatsAppUrl(
  productName: string,
  sku: string,
  price: number,
  variantName: string | undefined,
  settings: Pick<SiteSettingsDTO, "storeName" | "ownerName" | "whatsappNumber" | "currencySymbol">,
  locale: Locale = "fr"
): string {
  const sym = settings.currencySymbol || "MAD";
  const owner = settings.ownerName || "Ayman";
  const lines =
    locale === "ar"
      ? [
          `مرحباً ${owner} وفريق ${settings.storeName}!`,
          "",
          `أنا مهتم بهذه القطعة:`,
          `*${productName}*`,
          variantName ? `الخيار: ${variantName}` : null,
          `الرمز: ${sku}`,
          `السعر: ${formatPrice(price, sym)}`,
          "",
          `هل يمكنكم إخباري بالتوفر وتفاصيل التوصيل؟`,
        ]
      : locale === "en"
        ? [
            `Hello ${owner} & ${settings.storeName} Concierge!`,
            "",
            `I am interested in the following piece:`,
            `*${productName}*`,
            variantName ? `Finish / Option: ${variantName}` : null,
            `SKU: ${sku}`,
            `Price: ${formatPrice(price, sym)}`,
            "",
            `Could you please share availability and delivery details?`,
          ]
        : [
            `Bonjour ${owner} & la conciergerie ${settings.storeName} !`,
            "",
            `Je suis intéressé(e) par la pièce suivante :`,
            `*${productName}*`,
            variantName ? `Finition / Option : ${variantName}` : null,
            `Réf. SKU : ${sku}`,
            `Prix : ${formatPrice(price, sym)}`,
            "",
            `Pourriez-vous me communiquer la disponibilité et les délais de livraison au Maroc ?`,
          ];

  return buildWhatsAppUrl(settings.whatsappNumber, lines.filter(Boolean).join("\n"));
}
