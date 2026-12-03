import {
  CategoryDTO,
  ProductDTO,
  SiteSettingsDTO,
  WhatsAppOrderDTO,
} from "./types";
import { DEMO_CATEGORIES, DEMO_PRODUCTS, DEMO_SETTINGS } from "./demo-data";

interface DemoStoreState {
  settings: SiteSettingsDTO;
  categories: CategoryDTO[];
  products: ProductDTO[];
  orders: WhatsAppOrderDTO[];
}

const INITIAL_DEMO_ORDERS: WhatsAppOrderDTO[] = [
  {
    id: "ord-demo-1001",
    orderNumber: "NOOR-2026-1001",
    customerName: "Nadia Chraïbi",
    customerPhone: "+212 6 61 23 45 67",
    customerCity: "Casablanca",
    customerAddress: "18 Rue Jean Jaurès, Quartier Racine, Casablanca",
    notes: "Appeler 30 min avant la livraison.",
    items: [
      {
        key: "demo-prod-25",
        productId: "demo-prod-25",
        slug: "pulse-decor",
        name: "PULSE DECOR",
        brand: "Maison NOOR",
        sku: "NOR-025",
        image:
          "https://www.clariscompany.com/cdn/shop/files/pulse-decor-square-02.webp?v=1779847171&width=1933",
        price: 22000,
        compareAtPrice: null,
        variantName: '26" x 72"',
        quantity: 1,
      },
    ],
    subtotal: 22000,
    savings: 0,
    total: 22000,
    currencySymbol: "MAD",
    status: "NEW",
    paymentMethod: "CASH_ON_DELIVERY",
    paymentStatus: "PAY_ON_DELIVERY",
    whatsappMessage:
      "Commande NOOR-2026-1001 · PULSE DECOR (22 000 MAD) · Paiement à la livraison · Casablanca",
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: "ord-demo-1002",
    orderNumber: "NOOR-2026-1002",
    customerName: "Omar Berrada",
    customerPhone: "+212 6 62 88 19 40",
    customerCity: "Marrakech",
    customerAddress: "Avenue Mohammed VI, Hivernage, Marrakech",
    notes: "Villa Hivernage — installation souhaitée.",
    items: [
      {
        key: "demo-prod-28",
        productId: "demo-prod-28",
        slug: "orso",
        name: "ORSO",
        brand: "Maison NOOR",
        sku: "NOR-028",
        image:
          "https://www.clariscompany.com/cdn/shop/files/orso-square-01.webp?v=1779847169&width=2000",
        price: 10000,
        compareAtPrice: null,
        variantName: "32 / 4000K",
        quantity: 2,
      },
    ],
    subtotal: 20000,
    savings: 0,
    total: 20000,
    currencySymbol: "MAD",
    status: "CONFIRMED",
    paymentMethod: "WHATSAPP_CONCIERGE",
    paymentStatus: "PENDING_WHATSAPP",
    whatsappMessage:
      "Commande NOOR-2026-1002 · 2x ORSO (20 000 MAD) · Marrakech",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
];

const globalForDemo = globalThis as unknown as {
  __noorDemoStore?: DemoStoreState;
};

export function getDemoStore(): DemoStoreState {
  if (!globalForDemo.__noorDemoStore) {
    globalForDemo.__noorDemoStore = {
      settings: structuredClone(DEMO_SETTINGS),
      categories: structuredClone(DEMO_CATEGORIES),
      products: structuredClone(DEMO_PRODUCTS),
      orders: structuredClone(INITIAL_DEMO_ORDERS),
    };
  }
  return globalForDemo.__noorDemoStore;
}
