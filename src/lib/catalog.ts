import { prisma } from "./prisma";
import { hashPassword } from "./auth";
import {
  CategoryDTO,
  DEFAULT_HOMEPAGE_SECTIONS,
  DEFAULT_SITE_CONTENT,
  HomepageSectionConfig,
  ProductDTO,
  SiteContentConfig,
  SiteSettingsDTO,
} from "./types";
import { parseThemeColors } from "./themes";
import { Locale } from "./i18n";
import { getDemoStore } from "./demo-store";

export function parseJsonSafe<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function parseImages(imagesRaw: string): string[] {
  const parsed = parseJsonSafe<unknown[]>(imagesRaw, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((item): item is string => typeof item === "string" && item.length > 0);
}

export async function getSiteSettings(includeAdmin = false): Promise<SiteSettingsDTO> {
  if (!process.env.DATABASE_URL) return getDemoStore().settings;
  try {
  let settings = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });

  if (!settings) {
    settings = await prisma.siteSettings.create({
      data: {
        id: "default",
        adminEmail: "ayman@epic.ma",
        adminPasswordHash: hashPassword("epic2026"),
        sectionsJson: JSON.stringify(DEFAULT_HOMEPAGE_SECTIONS),
        contentJson: JSON.stringify(DEFAULT_SITE_CONTENT),
      },
    });
  }

  const parsedSections = parseJsonSafe<HomepageSectionConfig[]>(
    settings.sectionsJson,
    DEFAULT_HOMEPAGE_SECTIONS
  );
  const validSections =
    Array.isArray(parsedSections) && parsedSections.length > 0
      ? parsedSections
      : DEFAULT_HOMEPAGE_SECTIONS;

  const parsedContent = parseJsonSafe<Partial<SiteContentConfig>>(settings.contentJson, {});
  const mergedContent: SiteContentConfig = {
    ...DEFAULT_SITE_CONTENT,
    ...parsedContent,
    heroTranslations: {
      en: {
        ...DEFAULT_SITE_CONTENT.heroTranslations?.en,
        ...parsedContent.heroTranslations?.en,
      },
      ar: {
        ...DEFAULT_SITE_CONTENT.heroTranslations?.ar,
        ...parsedContent.heroTranslations?.ar,
      },
    },
    pillars:
      Array.isArray(parsedContent.pillars) && parsedContent.pillars.length > 0
        ? parsedContent.pillars
        : DEFAULT_SITE_CONTENT.pillars,
    trade: parsedContent.trade || DEFAULT_SITE_CONTENT.trade,
    testimonials:
      Array.isArray(parsedContent.testimonials) && parsedContent.testimonials.length > 0
        ? parsedContent.testimonials
        : DEFAULT_SITE_CONTENT.testimonials,
    gallery:
      Array.isArray(parsedContent.gallery) && parsedContent.gallery.length > 0
        ? parsedContent.gallery
        : DEFAULT_SITE_CONTENT.gallery,
    customBanner: parsedContent.customBanner || DEFAULT_SITE_CONTENT.customBanner,
  };

  const defLang: Locale =
    settings.defaultLanguage === "ar" || settings.defaultLanguage === "en"
      ? settings.defaultLanguage
      : "fr";

  const dto: SiteSettingsDTO = {
    id: settings.id,
    storeName: settings.storeName,
    ownerName: settings.ownerName || "Ayman",
    tagline: settings.tagline,
    logoText: settings.logoText,
    logoImage: settings.logoImage || "",
    defaultLanguage: defLang,
    contactEmail: settings.contactEmail,
    contactPhone: settings.contactPhone,
    storeAddress: settings.storeAddress,
    supportHours: settings.supportHours,
    announcementEnabled: settings.announcementEnabled,
    announcementText: settings.announcementText,
    announcementLink: settings.announcementLink,
    heroEyebrow: settings.heroEyebrow,
    heroHeadline: settings.heroHeadline,
    heroSubheadline: settings.heroSubheadline,
    heroCtaText: settings.heroCtaText,
    heroCtaLink: settings.heroCtaLink,
    heroSecondaryCtaText: settings.heroSecondaryCtaText,
    heroSecondaryCtaLink: settings.heroSecondaryCtaLink,
    heroImage: settings.heroImage,
    currencyCode: settings.currencyCode,
    currencySymbol: settings.currencySymbol,
    whatsappNumber: settings.whatsappNumber,
    whatsappGreeting: settings.whatsappGreeting,
    whatsappFooterNote: settings.whatsappFooterNote,
    checkoutMode: settings.checkoutMode,
    freeShippingThreshold: settings.freeShippingThreshold,
    instagramUrl: settings.instagramUrl,
    pinterestUrl: settings.pinterestUrl,
    facebookUrl: settings.facebookUrl,
    tiktokUrl: settings.tiktokUrl,
    themePreset: settings.themePreset || "zellige-gallery-2026",
    themeColors: parseThemeColors(settings.themeColorsJson, settings.themePreset),
    sections: validSections,
    content: mergedContent,
  };

  if (includeAdmin) {
    dto.adminEmail = settings.adminEmail;
  }

  return dto;
  } catch {
    return getDemoStore().settings;
  }
}

export async function getCategories(onlyActive = true): Promise<CategoryDTO[]> {
  if (!process.env.DATABASE_URL) return getDemoStore().categories;
  try {
  const categories = await prisma.category.findMany({
    where: onlyActive ? { isActive: true } : undefined,
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: {
      _count: {
        select: { products: { where: { isActive: true } } },
      },
    },
  });

  return categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    description: cat.description,
    image: cat.image,
    heroImage: cat.heroImage,
    subcategories: parseJsonSafe<string[]>(cat.subcategoriesJson, []),
    translations: parseJsonSafe(cat.translationsJson, {}),
    sortOrder: cat.sortOrder,
    isActive: cat.isActive,
    productCount: cat._count.products,
  }));
  } catch {
    return getDemoStore().categories;
  }
}

export function mapProductToDTO(
  p: {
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
    subcategory: string;
    images: string;
    materials: string;
    dimensions: string;
    shippingInfo: string;
    warranty: string;
    translationsJson?: string;
    stock: number;
    rating: number;
    reviewCount: number;
    isFeatured: boolean;
    isBestSeller: boolean;
    isNew: boolean;
    isActive: boolean;
    createdAt: Date;
    category?: { name: string; slug: string } | null;
    variants?: Array<{
      id: string;
      productId: string;
      name: string;
      finishHex: string;
      size: string;
      sku: string;
      price: number | null;
      stock: number;
      image: string;
    }>;
  }
): ProductDTO {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    brand: p.brand,
    sku: p.sku,
    shortDesc: p.shortDesc,
    description: p.description,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    categoryId: p.categoryId,
    categoryName: p.category?.name,
    categorySlug: p.category?.slug,
    subcategory: p.subcategory,
    images: parseImages(p.images),
    materials: p.materials,
    dimensions: p.dimensions,
    shippingInfo: p.shippingInfo,
    warranty: p.warranty,
    translations: parseJsonSafe(p.translationsJson, {}),
    stock: p.stock,
    rating: p.rating,
    reviewCount: p.reviewCount,
    isFeatured: p.isFeatured,
    isBestSeller: p.isBestSeller,
    isNew: p.isNew,
    isActive: p.isActive,
    variants: p.variants ?? [],
    createdAt: p.createdAt.toISOString(),
  };
}

export async function getProducts(options?: {
  onlyActive?: boolean;
  categorySlug?: string;
  featured?: boolean;
  bestSeller?: boolean;
  search?: string;
  limit?: number;
}): Promise<ProductDTO[]> {
  if (!process.env.DATABASE_URL) {
    let list = [...getDemoStore().products];
    if (options?.categorySlug) list = list.filter((p) => p.categorySlug === options.categorySlug);
    if (options?.featured) list = list.filter((p) => p.isFeatured);
    if (options?.bestSeller) list = list.filter((p) => p.isBestSeller);
    if (options?.limit) list = list.slice(0, options.limit);
    return list;
  }
  try {
  const where: Record<string, unknown> = {};
  if (options?.onlyActive !== false) where.isActive = true;
  if (options?.categorySlug) where.category = { slug: options.categorySlug };
  if (options?.featured) where.isFeatured = true;
  if (options?.bestSeller) where.isBestSeller = true;
  if (options?.search) {
    where.OR = [
      { name: { contains: options.search } },
      { brand: { contains: options.search } },
      { sku: { contains: options.search } },
      { shortDesc: { contains: options.search } },
      { materials: { contains: options.search } },
      { translationsJson: { contains: options.search } },
    ];
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      category: { select: { name: true, slug: true } },
      variants: true,
    },
    orderBy: [{ createdAt: "asc" }],
    take: options?.limit,
  });

  return products.map(mapProductToDTO);
  } catch {
    const list = getDemoStore().products;
    return options?.limit ? list.slice(0, options.limit) : list;
  }
}

export async function getProductBySlug(slug: string): Promise<ProductDTO | null> {
  if (!process.env.DATABASE_URL) {
    return getDemoStore().products.find((p) => p.slug === slug) ?? null;
  }
  try {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: { select: { name: true, slug: true } },
      variants: true,
    },
  });

  if (!product) return null;
  return mapProductToDTO(product);
  } catch {
    return getDemoStore().products.find((p) => p.slug === slug) ?? null;
  }
}
