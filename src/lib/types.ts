import { ThemeColors } from "./themes";
import { Locale } from "./i18n";

export interface ProductVariantDTO {
  id: string;
  productId: string;
  name: string;
  finishHex: string;
  size: string;
  sku: string;
  price: number | null;
  stock: number;
  image: string;
}

export interface CategoryTranslation {
  name?: string;
  description?: string;
  subcategories?: string[];
}

export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  heroImage: string;
  subcategories: string[];
  translations: { en?: CategoryTranslation; ar?: CategoryTranslation };
  sortOrder: number;
  isActive: boolean;
  productCount?: number;
}

export interface ProductTranslation {
  name?: string;
  shortDesc?: string;
  description?: string;
  materials?: string;
  shippingInfo?: string;
  warranty?: string;
}

export interface ProductDTO {
  id: string;
  name: string;
  slug: string;
  brand: string;
  sku: string;
  shortDesc: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  categoryId: string;
  categoryName?: string;
  categorySlug?: string;
  subcategory: string;
  images: string[];
  materials: string;
  dimensions: string;
  shippingInfo: string;
  warranty: string;
  translations: { en?: ProductTranslation; ar?: ProductTranslation };
  stock: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNew: boolean;
  isActive: boolean;
  variants: ProductVariantDTO[];
  createdAt?: string;
}

export type HomepageSectionId =
  | "hero"
  | "pillars"
  | "categories"
  | "featured"
  | "trade"
  | "testimonials"
  | "gallery"
  | "customBanner";

export interface HomepageSectionConfig {
  id: HomepageSectionId;
  enabled: boolean;
}

export interface PillarItem {
  title: { fr: string; en: string; ar: string };
  sub: { fr: string; en: string; ar: string };
}

export interface TestimonialItem {
  quote: { fr: string; en: string; ar: string };
  author: string;
  location: { fr: string; en: string; ar: string };
  piece: { fr: string; en: string; ar: string };
}

export interface GalleryItem {
  image: string;
  handle: string;
  caption: { fr: string; en: string; ar: string };
}

export interface SiteContentConfig {
  heroTranslations?: {
    en?: {
      eyebrow?: string;
      headline?: string;
      subheadline?: string;
      ctaText?: string;
      secondaryCtaText?: string;
      announcementText?: string;
      tagline?: string;
    };
    ar?: {
      eyebrow?: string;
      headline?: string;
      subheadline?: string;
      ctaText?: string;
      secondaryCtaText?: string;
      announcementText?: string;
      tagline?: string;
    };
  };
  pillars: PillarItem[];
  trade: {
    title: { fr: string; en: string; ar: string };
    body: { fr: string; en: string; ar: string };
    cta: { fr: string; en: string; ar: string };
  };
  testimonials: TestimonialItem[];
  gallery: GalleryItem[];
  customBanner: {
    eyebrow: { fr: string; en: string; ar: string };
    title: { fr: string; en: string; ar: string };
    body: { fr: string; en: string; ar: string };
    ctaText: { fr: string; en: string; ar: string };
    ctaLink: string;
    image: string;
  };
}

export interface SiteSettingsDTO {
  id: string;
  storeName: string;
  ownerName: string;
  tagline: string;
  logoText: string;
  logoImage: string;
  defaultLanguage: Locale;
  contactEmail: string;
  contactPhone: string;
  storeAddress: string;
  supportHours: string;
  announcementEnabled: boolean;
  announcementText: string;
  announcementLink: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCtaText: string;
  heroCtaLink: string;
  heroSecondaryCtaText: string;
  heroSecondaryCtaLink: string;
  heroImage: string;
  currencyCode: string;
  currencySymbol: string;
  whatsappNumber: string;
  whatsappGreeting: string;
  whatsappFooterNote: string;
  checkoutMode: string;
  freeShippingThreshold: number;
  instagramUrl: string;
  pinterestUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  themePreset: string;
  themeColors: ThemeColors;
  sections: HomepageSectionConfig[];
  content: SiteContentConfig;
  adminEmail?: string;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  brand: string;
  sku: string;
  image: string;
  price: number;
  compareAtPrice: number | null;
  variantId?: string;
  variantName?: string;
  finishHex?: string;
  quantity: number;
}

export interface WhatsAppOrderDTO {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerCity: string;
  customerAddress: string;
  notes: string;
  items: CartItem[];
  subtotal: number;
  savings: number;
  total: number;
  currencySymbol: string;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  whatsappMessage: string;
  createdAt: string;
}

export const DEFAULT_HOMEPAGE_SECTIONS: HomepageSectionConfig[] = [
  { id: "hero", enabled: true },
  { id: "categories", enabled: true },
  { id: "featured", enabled: true },
  { id: "pillars", enabled: false },
  { id: "customBanner", enabled: false },
  { id: "trade", enabled: false },
  { id: "testimonials", enabled: false },
  { id: "gallery", enabled: false },
];

export const DEFAULT_SITE_CONTENT: SiteContentConfig = {
  heroTranslations: {
    en: {
      eyebrow: "MOROCCO ARCHITECTURAL EDITION · 2026",
      headline: "Effortless Architectural Luxury",
      subheadline:
        "Elevate your residence with timeless architectural furniture, solid-wood vanities, and sculptural lighting — curated by Ayman for extraordinary interiors across Morocco.",
      ctaText: "Explore Collection",
      secondaryCtaText: "Bath & Vanities",
      announcementText:
        "COMPLIMENTARY WHATSAPP CONCIERGE · PRIVATE SALE UP TO 30% OFF · WHITE-GLOVE DELIVERY ACROSS MOROCCO",
      tagline: "Effortless Architectural Luxury",
    },
    ar: {
      eyebrow: "الإصدار المعماري المغرب · 2026",
      headline: "الفخامة المعمارية بكل بساطة",
      subheadline:
        "ارتقِ بمنزلك مع أثاث معماري خالد، خزائن حمام من الخشب الصلب وإضاءة منحوتة — مختارة بعناية من طرف أيمن لأرقى الإقامات في المغرب.",
      ctaText: "استكشف التشكيلة",
      secondaryCtaText: "أثاث الحمام والمغاسل",
      announcementText:
        "خدمة واتساب مجانية · عروض خاصة تصل إلى 30% · توصيل وتركيب فاخر لجميع مدن المغرب",
      tagline: "الفخامة المعمارية بكل بساطة",
    },
  },
  pillars: [
    {
      title: {
        fr: "Commande Directe WhatsApp",
        en: "Direct WhatsApp Concierge",
        ar: "طلب مباشر عبر واتساب",
      },
      sub: {
        fr: "Ajoutez au panier et confirmez avec Ayman — sans paiement en ligne",
        en: "Add to bag & confirm directly with Ayman — zero online checkout friction",
        ar: "أضف للسلة وأكد طلبك مباشرة مع أيمن — بدون دفع إلكتروني",
      },
    },
    {
      title: {
        fr: "Livraison Gants Blancs Maroc",
        en: "White-Glove Delivery Morocco",
        ar: "توصيل فاخر بجميع مدن المغرب",
      },
      sub: {
        fr: "Casablanca, Rabat, Marrakech, Tanger & tout le Royaume",
        en: "Casablanca, Rabat, Marrakech, Tangier & nationwide",
        ar: "الدار البيضاء، الرباط، مراكش، طنجة وكافة المملكة",
      },
    },
    {
      title: {
        fr: "Matériaux Nobles & Durables",
        en: "Heirloom Natural Materials",
        ar: "خامات طبيعية فاخرة ومستدامة",
      },
      sub: {
        fr: "Chêne massif, travertin romain, albâtre & laiton brossé",
        en: "Solid white oak, Roman travertine, alabaster & brushed brass",
        ar: "خشب البلوط الصلب، الترافرتين الروماني، المرمر والنحاس المصقول",
      },
    },
    {
      title: {
        fr: "Garantie Constructeur",
        en: "Manufacturer Warranty",
        ar: "ضمان المصنع المعتمد",
      },
      sub: {
        fr: "Jusqu'à la garantie à vie sur MYLO, Riobel, Blanco & ROHL",
        en: "Up to lifetime coverage across MYLO, Riobel, Blanco & ROHL",
        ar: "تغطية تصل لضمان مدى الحياة على كبرى الدور العالمية",
      },
    },
  ],
  trade: {
    title: {
      fr: "Le Programme Pro EPIC Maroc",
      en: "The EPIC Morocco Trade Program",
      ar: "برنامج المهنيين EPIC المغرب",
    },
    body: {
      fr: "Profitez de remises professionnelles dédiées, d'échantillons pierre & chêne offerts, d'une conciergerie WhatsApp directe avec Ayman et de livraisons coordonnées sur vos chantiers à Casablanca, Rabat, Marrakech et Tanger.",
      en: "Unlock dedicated trade pricing, complimentary oak & stone samples, direct WhatsApp project concierge with Ayman, and coordinated deliveries to Casablanca, Rabat, Marrakech, and Tangier.",
      ar: "استفد من أسعار خاصة للمهندسين والمصممين، عينات مجانية للخشب والحجر الطبيعي، ومرافقة مباشرة عبر واتساب مع أيمن وتوصيل منسّق لمشاريعكم في الدار البيضاء، الرباط، مراكش وطنجة.",
    },
    cta: {
      fr: "Rejoindre l'Espace Pro",
      en: "Apply for Trade Access",
      ar: "انضم لفضاء المهنيين",
    },
  },
  testimonials: [
    {
      quote: {
        fr: "Le meuble vasque Arlo en chêne massif a totalement transformé notre salle de bain parentale. L'accompagnement d'Ayman sur WhatsApp a rendu la livraison à Casablanca d'une simplicité remarquable.",
        en: "The Arlo solid-oak vanity completely transformed our primary bath. Ayman's WhatsApp concierge made sourcing and delivery in Casablanca effortless.",
        ar: "خزانة الحمام Arlo من خشب البلوط الصلب غيّرت تماماً شكل حمامنا الرئيسي. مرافقة أيمن عبر واتساب جعلت الاختيار والتوصيل بالدار البيضاء في غاية السلاسة.",
      },
      author: "Salma & Karim Benali",
      location: { fr: "Anfa, Casablanca", en: "Anfa, Casablanca", ar: "أنفا، الدار البيضاء" },
      piece: { fr: "Meuble Vasque Arlo 105 cm", en: "Arlo 105cm Fluted Vanity", ar: "خزانة حمام Arlo 105 سم" },
    },
    {
      quote: {
        fr: "En tant qu'atelier d'architecture à Marrakech, disposer d'un contact direct avec EPIC et d'une livraison gants blancs fiable fait toute la différence pour nos projets de villas et riads.",
        en: "As an architecture studio in Marrakech, having direct WhatsApp specification and reliable white-glove delivery makes EPIC our go-to partner for villas and riads.",
        ar: "كمكتب هندسة معمارية بمراكش، التواصل المباشر مع EPIC والتوصيل الفاخر الموثوق يصنعان فرقاً حقيقياً في مشاريع الفيلات والرياضات.",
      },
      author: "Atelier Youssef El Mansouri",
      location: { fr: "Guéliz, Marrakech", en: "Gueliz, Marrakech", ar: "جليز، مراكش" },
      piece: { fr: "Partenaire Pro · 14 Projets", en: "Trade Partner · 14 Projects", ar: "شريك مهني · 14 مشروعاً" },
    },
    {
      quote: {
        fr: "Notre canapé modulaire Verona en bouclé et notre table basse en travertin romain semblent tout droit sortis d'un magazine d'architecture. Une qualité rare au Maroc.",
        en: "Our Verona bouclé sectional and Roman travertine coffee table look straight out of an architecture magazine. Truly rare quality in Morocco.",
        ar: "الأريكة المعيارية Verona وطاولة الترافرتين الروماني تبدوان كأنهما من مجلة تصميم عالمية. جودة استثنائية ونادرة في المغرب.",
      },
      author: "Inès & Mehdi Tazi",
      location: { fr: "Souissi, Rabat", en: "Souissi, Rabat", ar: "السويسي، الرباط" },
      piece: { fr: "Canapé Modulaire Verona", en: "Verona Modular Sectional", ar: "أريكة فيرونا المعيارية" },
    },
  ],
  gallery: [
    {
      image: "/images/hero-living.jpg",
      handle: "@atelier.casablanca",
      caption: {
        fr: "Lumière matinale sur le Canapé Modulaire Verona Albâtre",
        en: "Morning light on the Verona Alabaster Sectional",
        ar: "ضوء الصباح على أريكة فيرونا بلون المرمر",
      },
    },
    {
      image: "/images/prod-chester-vanity.jpg",
      handle: "@maison.anfa",
      caption: {
        fr: "Meuble Vasque Chester 80 cm dans une suite à Anfa",
        en: "Chester 80cm Solid Maple Vanity in an Anfa suite",
        ar: "خزانة تشيستر 80 سم في جناح رئيسي بأنفا",
      },
    },
    {
      image: "/images/cat-decor.jpg",
      handle: "@dar.marrakech",
      caption: {
        fr: "Miroir Cintré en Laiton Brossé sur mur tadelakt clair",
        en: "Arched Brushed Brass Mirror against warm tadelakt plaster",
        ar: "مرآة مقوّسة من النحاس المصقول على جدار تدلاكت دافئ",
      },
    },
    {
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=85",
      handle: "@studio.souissi",
      caption: {
        fr: "Ambiance spa minérale avec chêne Arlo & or brossé Riobel",
        en: "Mineral spa sanctuary with Arlo Oak & brushed gold fixtures",
        ar: "أجواء سبا معدنية مع خشب البلوط والذهب المصقول",
      },
    },
    {
      image: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=85",
      handle: "@villa.tanger",
      caption: {
        fr: "Table à Manger Modena en Chêne Cannelé pour 10 convives",
        en: "Modena Fluted Oak Dining Table for weekend hosting",
        ar: "طاولة طعام مودينا من البلوط المضلع لـ 10 ضيوف",
      },
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
      handle: "@palmeraie.living",
      caption: {
        fr: "Salon Terrasse Capri en Teck Grade-A au coucher du soleil",
        en: "Capri Grade-A Teak Patio Lounge at golden hour",
        ar: "صالون خارجي كابري من خشب الساج عند الغروب",
      },
    },
  ],
  customBanner: {
    eyebrow: {
      fr: "OFFRE SPÉCIALE EPIC",
      en: "EPIC SPECIAL EDITION",
      ar: "عرض خاص من EPIC",
    },
    title: {
      fr: "Aménagez Votre Villa avec Ayman",
      en: "Design Your Residence with Ayman",
      ar: "صمّم فيلتك ومنزلك بمرافقة أيمن",
    },
    body: {
      fr: "Prenez rendez-vous dans notre showroom de Casablanca ou envoyez vos plans sur WhatsApp pour un accompagnement sur mesure.",
      en: "Book a private appointment at our Casablanca showroom or share your floor plans on WhatsApp for tailored curation.",
      ar: "احجز موعداً خاصاً في معرضنا بالدار البيضاء أو أرسل مخططاتك عبر واتساب لمرافقة مخصصة.",
    },
    ctaText: {
      fr: "Découvrir la Boutique",
      en: "Explore Store",
      ar: "استكشف المتجر",
    },
    ctaLink: "/shop",
    image: "/images/hero-living.jpg",
  },
};

export function formatPrice(amount: number, symbol = "$"): string {
  const cleanSym = symbol.trim();
  if (cleanSym === "$") {
    return `$${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  const formatted = amount
    .toLocaleString("fr-FR", {
      minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    })
    .replace(/\u202f/g, " ");

  if (cleanSym === "MAD" || cleanSym === "DH" || cleanSym === "€" || cleanSym === "AED") {
    return `${formatted} ${cleanSym}`;
  }
  return `${cleanSym}${formatted}`;
}

export function getDiscountPercent(price: number, compareAtPrice: number | null): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}
