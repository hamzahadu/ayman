import { PrismaClient } from "@prisma/client";
import crypto from "crypto";
import { DEFAULT_HOMEPAGE_SECTIONS, DEFAULT_SITE_CONTENT } from "../src/lib/types";
import { DEFAULT_THEME_COLORS } from "../src/lib/themes";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return `${salt}:${derived}`;
}

const NOOR_PRODUCTS = [
  {
    "idx": 0,
    "name": "STONE",
    "slug": "stone",
    "brand": "Maison NOOR",
    "sku": "NOR-001",
    "shortDesc": "[FROM] Miroir LED architectural STONE façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural STONE façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 10000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Organique",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/WEB_stone_gallery_stone-limeplaster-straight-evening-4x5_1x1_4cbcc0ca-18a8-484c-a868-b1e9cc660d8d.webp?v=1793825747&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/stone-square-01.webp?v=1788534883&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/stone-square-05.webp?v=1779847208&width=1340",
      "https://www.clariscompany.com/cdn/shop/files/WEB_stone_gallery_web-terra-stone-slate-02-frontal-square-v1_1x1_9d1358cc-33b3-449e-a750-9236e97f1cd2.webp?v=1794255316&width=1254"
    ],
    "materials": "anti-fog, asymmetric-mirror, bathroom-mirror, diamond-clearvision, led-mirror, vanity-mirror, wave-motion-sensor",
    "dimensions": "25.5\" x 40.5\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "STONE",
        "shortDesc": "[FROM] STONE takes its cue from raw, asymmetric rock and cuts it clean. Frameless and backlit, the shape does the work and the light sits behind it. A Wave M",
        "description": "STONE takes its cue from raw, asymmetric rock and cuts it clean. Frameless and backlit, the shape does the work and the light sits behind it. A Wave Motion sensor switches and dims it without a fingerprint on the glass. Anti-fog comes standard. Diamond ClearVision, an extra-low-iron Belgian glass, so whites stay white in the reflection. Tri-Temp colour switching available. Vertical format. One size, 25.5\" × 40.5\", in stock and ships within 2 to 3 business days. Other sizes are built to order thr",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "STONE",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز STONE مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز STONE مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 18,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": true,
    "variants": [
      {
        "name": "25.5\" x 40.5\" / 3000K / Wave Motion",
        "finishHex": "#000000",
        "size": "25.5\" x 40.5\"",
        "sku": "STO-255405-D-L3KWMAF",
        "price": 10000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/WEB_stone_gallery_stone-limeplaster-straight-evening-4x5_1x1_4cbcc0ca-18a8-484c-a868-b1e9cc660d8d.webp?v=1793825747&width=1024"
      },
      {
        "name": "25.5\" x 40.5\" / 4000K / Wave Motion",
        "finishHex": "#C8961E",
        "size": "25.5\" x 40.5\" / 4000K / Wave Motion",
        "sku": "STO-255405-D-L4KWMAF",
        "price": 10000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/stone-square-01.webp?v=1788534883&width=2000"
      },
      {
        "name": "25.5\" x 40.5\" / Tri-Temp / Wave Motion",
        "finishHex": "#F7F7F7",
        "size": "25.5\" x 40.5\" / Tri-Temp / Wave Motion",
        "sku": "STO-255405-D-L3TWMAF",
        "price": 11000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/stone-square-05.webp?v=1779847208&width=1340"
      }
    ]
  },
  {
    "idx": 1,
    "name": "VIANO",
    "slug": "viano",
    "brand": "Maison NOOR",
    "sku": "NOR-002",
    "shortDesc": "[FROM] Miroir LED architectural VIANO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural VIANO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 10000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/viano-square-01.webp?v=1779847210&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/viano-square-02.webp?v=1788633671&width=2400",
      "https://www.clariscompany.com/cdn/shop/files/viano-square-03.webp?v=1788633671&width=2400"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, industry-clinic, led-mirror, round-mirror, soft-touch, vanity-mirror",
    "dimensions": "29.5 | 33.5 | 37.5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "VIANO",
        "shortDesc": "[FROM] VIANO is a round mirror in slim matte stainless steel, black or white. Backlit through the glass, with a Soft-Touch sensor on the face. A clean circle",
        "description": "VIANO is a round mirror in slim matte stainless steel, black or white. Backlit through the glass, with a Soft-Touch sensor on the face. A clean circle, plainly framed. Plug-in, so it hangs where a hardwire would not reach. Diamond ClearVision, an extra-low-iron Belgian glass. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "VIANO",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز VIANO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز VIANO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 19,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": true,
    "variants": [
      {
        "name": "29.5 / Black Matte / 5000K",
        "finishHex": "#000000",
        "size": "29.5",
        "sku": "VIA-295-D-L5KST-BMT",
        "price": 10000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/viano-square-01.webp?v=1779847210&width=2000"
      },
      {
        "name": "29.5 / Black Matte / 4000K",
        "finishHex": "#C8961E",
        "size": "33.5",
        "sku": "VIA-295-D-L4KST-BMT",
        "price": 10400,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/viano-square-02.webp?v=1788633671&width=2400"
      },
      {
        "name": "29.5 / Black Matte / 3000K",
        "finishHex": "#F7F7F7",
        "size": "37.5",
        "sku": "VIA-295-D-L3KST-BMT",
        "price": 10400,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/viano-square-03.webp?v=1788633671&width=2400"
      }
    ]
  },
  {
    "idx": 2,
    "name": "COMO",
    "slug": "como",
    "brand": "Maison NOOR",
    "sku": "NOR-003",
    "shortDesc": "Miroir LED architectural COMO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural COMO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 13000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/como-square-01.webp?v=1779847039&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/como-square-02.webp?v=1779847039&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/como-square-03.webp?v=1779847039&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/como-square-04.webp?v=1779847039&width=2000"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, led-mirror, round-mirror, vanity-mirror",
    "dimensions": "39.5 x 33.5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "COMO",
        "shortDesc": "COMO takes its form from the phases of the moon: a round mirror, slightly offset, that never quite sits still. Backlit, the light settles on the wall ",
        "description": "COMO takes its form from the phases of the moon: a round mirror, slightly offset, that never quite sits still. Backlit, the light settles on the wall behind the glass. Universal hardware lets it hang more than one way, so the same piece can lean left, sit centred, or lean right. Hung once, hung again. Diamond ClearVision, an extra-low-iron Belgian glass, on a polished edge. Hardwired, with a wall switch. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "COMO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز COMO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز COMO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 20,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": true,
    "variants": [
      {
        "name": "39.5 x 33.5 / 4000K",
        "finishHex": "#000000",
        "size": "39.5 x 33.5",
        "sku": "COM-395335-D-U-L4K",
        "price": 13000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/como-square-01.webp?v=1779847039&width=2000"
      },
      {
        "name": "39.5 x 33.5 / 3000K",
        "finishHex": "#C8961E",
        "size": "39.5 x 33.5 / 3000K",
        "sku": "COM-395335-D-U-L3K",
        "price": 13000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/como-square-02.webp?v=1779847039&width=2000"
      }
    ]
  },
  {
    "idx": 3,
    "name": "GIGI",
    "slug": "gigi",
    "brand": "Maison NOOR",
    "sku": "NOR-004",
    "shortDesc": "[FROM] Miroir LED architectural GIGI façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural GIGI façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 13500,
    "compareAtPrice": null,
    "categorySlug": "gemini-collection",
    "subcategory": "Rectangulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/gigi-square-01.webp?v=1779884629&width=1340",
      "https://www.clariscompany.com/cdn/shop/files/gigi-square-02.webp?v=1779884629&width=2304",
      "https://www.clariscompany.com/cdn/shop/files/gigi-square-03.webp?v=1779884630&width=1340",
      "https://www.clariscompany.com/cdn/shop/files/gigi-square-04.webp?v=1779884629&width=2000"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, home-living, led-mirror, vanity-mirror",
    "dimensions": "Ø 32\" back / Ø 26\" mirror | Ø 36\" back / Ø 26\" mirror | Ø 36\" back / Ø 30\" mirror",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "GIGI",
        "shortDesc": "[FROM] There is something effortlessly resolved about GIGI. A single circular form with one circular aperture. Small in scale. Not the quietest piece in the ",
        "description": "There is something effortlessly resolved about GIGI. A single circular form with one circular aperture. Small in scale. Not the quietest piece in the room. Bronze Frosted Belgian glass over a Diamond ClearVision mirror, so the warm ring frames a true reflection. Backlit at 3000K, or unlit. By Benoît Gérard for the Gemini Collection. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "GIGI",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز GIGI مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز GIGI مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 21,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": true,
    "variants": [
      {
        "name": "Ø 32\" back / Ø 26\" mirror / Bronze Frosted / NO LED",
        "finishHex": "#000000",
        "size": "Ø 32\" back / Ø 26\" mirror",
        "sku": "GIG-32-M26-BF",
        "price": 13500,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/gigi-square-01.webp?v=1779884629&width=1340"
      },
      {
        "name": "Ø 32\" back / Ø 26\" mirror / Bronze Frosted / 3000K",
        "finishHex": "#C8961E",
        "size": "Ø 36\" back / Ø 26\" mirror",
        "sku": "GIG-32-M26-BF-L3K",
        "price": 15500,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/gigi-square-02.webp?v=1779884629&width=2304"
      },
      {
        "name": "Ø 36\" back / Ø 26\" mirror / Bronze Frosted / NO LED",
        "finishHex": "#F7F7F7",
        "size": "Ø 36\" back / Ø 30\" mirror",
        "sku": "GIG-36-M26-BF",
        "price": 15500,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/gigi-square-03.webp?v=1779884630&width=1340"
      }
    ]
  },
  {
    "idx": 4,
    "name": "DIMO",
    "slug": "dimo",
    "brand": "Maison NOOR",
    "sku": "NOR-005",
    "shortDesc": "[FROM] Miroir LED architectural DIMO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural DIMO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 8000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/dimo-bathroom-stone-vanity-01-portrait.webp?v=1785982884&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/dimo-bathroom-bath-01-portrait.webp?v=1785982896&width=1122",
      "https://www.clariscompany.com/cdn/shop/files/dimo-square-01.webp?v=1779847112&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/dimo-square-03.webp?v=1779847112&width=2000"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, led-mirror, makeup-mirror, rectangle-mirror, soft-touch, vanity-mirror, wave-motion-sensor",
    "dimensions": "24x32 | 48x30",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "DIMO",
        "shortDesc": "[FROM] DIMO is a rounded rectangle with bright, even front lighting. The light sits on the face, so it works for makeup and shaving rather than mood. A touch",
        "description": "DIMO is a rounded rectangle with bright, even front lighting. The light sits on the face, so it works for makeup and shaving rather than mood. A touchless Wave Motion sensor switches and dims it without a fingerprint on the glass. Diamond ClearVision, an extra-low-iron Belgian glass, so skin tones come back true. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "DIMO",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز DIMO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز DIMO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 22,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": true,
    "variants": [
      {
        "name": "24x32 / 5000K / Wave Motion",
        "finishHex": "#000000",
        "size": "24x32",
        "sku": "DIM-2432-D-L5KWM",
        "price": 8300,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/dimo-bathroom-stone-vanity-01-portrait.webp?v=1785982884&width=2000"
      },
      {
        "name": "24x32 / 4000K / Wave Motion",
        "finishHex": "#C8961E",
        "size": "48x30",
        "sku": "DIM-2432-D-L4KWM",
        "price": 8700,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/dimo-bathroom-bath-01-portrait.webp?v=1785982896&width=1122"
      },
      {
        "name": "24x32 / 3000K / Wave Motion",
        "finishHex": "#F7F7F7",
        "size": "24x32 / 3000K / Wave Motion",
        "sku": "DIM-2432-D-L3KWM",
        "price": 8700,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/dimo-square-01.webp?v=1779847112&width=2000"
      }
    ]
  },
  {
    "idx": 5,
    "name": "BENO",
    "slug": "beno",
    "brand": "Maison NOOR",
    "sku": "NOR-006",
    "shortDesc": "Miroir LED architectural BENO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural BENO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Sur Mesure",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/cs-beno-02-night.jpg?v=1788633597&width=2048",
      "https://www.clariscompany.com/cdn/shop/files/BENONight.jpg?v=1788633597&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/BENODay.jpg?v=1788633597&width=2000"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, vanity-mirror",
    "dimensions": "7",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "BENO",
        "shortDesc": "BENO lights from the top and one side. The off-centre band gives the rectangle a direction without adding a frame. Front-lit, bright, and easy to pair",
        "description": "BENO lights from the top and one side. The off-centre band gives the rectangle a direction without adding a frame. Front-lit, bright, and easy to pair: one alone, or two side by side. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "BENO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز BENO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز BENO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 23,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": true,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "7",
        "sku": "CLR-BENO",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/cs-beno-02-night.jpg?v=1788633597&width=2048"
      }
    ]
  },
  {
    "idx": 6,
    "name": "PULSE STUDIO",
    "slug": "pulse-studio",
    "brand": "Maison NOOR",
    "sku": "NOR-007",
    "shortDesc": "Miroir LED architectural PULSE STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition rési",
    "description": "Miroir LED architectural PULSE STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "art-collection",
    "subcategory": "Arche",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/pulse-inverted-hero-1x1.webp?v=1787538411&width=2048",
      "https://www.clariscompany.com/cdn/shop/files/pulse-inverted-gym-1x1.webp?v=1787538411&width=2048",
      "https://www.clariscompany.com/cdn/shop/files/pulse-inverted-dressing-room-1x1.webp?v=1787538411&width=2048",
      "https://www.clariscompany.com/cdn/shop/files/pulse-inverted-pilates-16x9.webp?v=1787538411&width=2048"
    ],
    "materials": "anti-fog, commercial, diamond-clearvision, get-quote, industry-fitting-room, industry-gym, industry-retail, industry-studio",
    "dimensions": "3",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "PULSE STUDIO",
        "shortDesc": "PULSE STUDIO is the large-format edition of PULSE, the form turned through 180 degrees: the soft curve sits at the crown and the base runs straight. B",
        "description": "PULSE STUDIO is the large-format edition of PULSE, the form turned through 180 degrees: the soft curve sits at the crown and the base runs straight. Backlit, with Wave Motion control and anti-fog as standard. Fully customizable: dimensions and configuration are built to your order. Diamond ClearVision, an extra-low-iron Belgian glass. Part of the Studio Line. Built to order and quoted per project. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "PULSE STUDIO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز PULSE STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توص",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز PULSE STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 24,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": true,
    "variants": [
      {
        "name": "4000K",
        "finishHex": "#000000",
        "size": "3",
        "sku": "CLR-PULSE-",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/pulse-inverted-hero-1x1.webp?v=1787538411&width=2048"
      },
      {
        "name": "3000K",
        "finishHex": "#C8961E",
        "size": "3000K",
        "sku": "CLR-PULSE-",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/pulse-inverted-gym-1x1.webp?v=1787538411&width=2048"
      },
      {
        "name": "Tri-Temp",
        "finishHex": "#F7F7F7",
        "size": "Tri-Temp",
        "sku": "CLR-PULSE-",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/pulse-inverted-dressing-room-1x1.webp?v=1787538411&width=2048"
      }
    ]
  },
  {
    "idx": 7,
    "name": "SOUL STUDIO",
    "slug": "soul-studio",
    "brand": "Maison NOOR",
    "sku": "NOR-008",
    "shortDesc": "Miroir LED architectural SOUL STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résis",
    "description": "Miroir LED architectural SOUL STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "art-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/soul-frost-home-gym-1x1.webp?v=1788205419&width=2048",
      "https://www.clariscompany.com/cdn/shop/files/soul-frost-wide-16x9.webp?v=1788205419&width=2048"
    ],
    "materials": "anti-fog, commercial, diamond-clearvision, get-quote, industry-gym, industry-studio, led-mirror, rectangle-mirror",
    "dimensions": "3",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "SOUL STUDIO",
        "shortDesc": "SOUL STUDIO is the large-format edition of SOUL: rounded corners and a soft frosted edge that spreads the LED into an even halo. Backlit, with Wave Mo",
        "description": "SOUL STUDIO is the large-format edition of SOUL: rounded corners and a soft frosted edge that spreads the LED into an even halo. Backlit, with Wave Motion control and anti-fog as standard. Fully customizable: dimensions and configuration are built to your order. Diamond ClearVision, an extra-low-iron Belgian glass. Part of the Studio Line. Built to order and quoted per project. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "SOUL STUDIO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز SOUL STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز SOUL STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 25,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": true,
    "variants": [
      {
        "name": "4000K",
        "finishHex": "#000000",
        "size": "3",
        "sku": "CLR-SOUL-S",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/soul-frost-home-gym-1x1.webp?v=1788205419&width=2048"
      },
      {
        "name": "Tri-Temp",
        "finishHex": "#C8961E",
        "size": "Tri-Temp",
        "sku": "CLR-SOUL-S",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/soul-frost-wide-16x9.webp?v=1788205419&width=2048"
      }
    ]
  },
  {
    "idx": 8,
    "name": "ANIMA STUDIO",
    "slug": "anima-studio",
    "brand": "Maison NOOR",
    "sku": "NOR-009",
    "shortDesc": "Miroir LED architectural ANIMA STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition rési",
    "description": "Miroir LED architectural ANIMA STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "art-collection",
    "subcategory": "Sur Mesure",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/anima-halo-home-gym-1x1.webp?v=1788225898&width=2048",
      "https://www.clariscompany.com/cdn/shop/files/anima-halo-medical-1x1.webp?v=1788225897&width=2048",
      "https://www.clariscompany.com/cdn/shop/files/anima-halo-physio-1x1.webp?v=1788225897&width=2048",
      "https://www.clariscompany.com/cdn/shop/files/anima-halo-pilates-1x1.webp?v=1788225897&width=2048"
    ],
    "materials": "commercial, diamond-clearvision, get-quote, industry-gym, industry-studio, led-mirror, rectangle-mirror, studio-line",
    "dimensions": "3",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "ANIMA STUDIO",
        "shortDesc": "ANIMA STUDIO is the large-format edition of ANIMA: a clean rectangle with a frosted frame and a calm, even glow. The LED configuration is specified wi",
        "description": "ANIMA STUDIO is the large-format edition of ANIMA: a clean rectangle with a frosted frame and a calm, even glow. The LED configuration is specified with the order. Fully customizable: dimensions and configuration are built to your order. Diamond ClearVision, an extra-low-iron Belgian glass. Part of the Studio Line. Built to order and quoted per project. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "ANIMA STUDIO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز ANIMA STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توص",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز ANIMA STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 26,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "3",
        "sku": "CLR-ANIMA-",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/anima-halo-home-gym-1x1.webp?v=1788225898&width=2048"
      }
    ]
  },
  {
    "idx": 9,
    "name": "VITA STUDIO",
    "slug": "vita-studio",
    "brand": "Maison NOOR",
    "sku": "NOR-010",
    "shortDesc": "Miroir LED architectural VITA STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résis",
    "description": "Miroir LED architectural VITA STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "art-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/vita-studio-gym-1x1.webp?v=1788191665&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/vita-studio-wide-16x9.webp?v=1788122390&width=2048"
    ],
    "materials": "anti-fog, commercial, diamond-clearvision, get-quote, industry-gym, industry-studio, led-mirror, rectangle-mirror",
    "dimensions": "3",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "VITA STUDIO",
        "shortDesc": "VITA STUDIO is the large-format edition of VITA: a soft rounded profile with a slim frosted inner band that keeps the light contained on the glass. Tr",
        "description": "VITA STUDIO is the large-format edition of VITA: a soft rounded profile with a slim frosted inner band that keeps the light contained on the glass. Tri-Temp backlight, Wave Motion control. Fully customizable: dimensions and configuration are built to your order. Diamond ClearVision, an extra-low-iron Belgian glass. Part of the Studio Line. Built to order and quoted per project. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "VITA STUDIO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز VITA STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز VITA STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 27,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "Tri-Temp",
        "finishHex": "#000000",
        "size": "3",
        "sku": "CLR-VITA-S",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/vita-studio-gym-1x1.webp?v=1788191665&width=1360"
      }
    ]
  },
  {
    "idx": 10,
    "name": "MARLOWE STUDIO",
    "slug": "marlowe-studio",
    "brand": "Maison NOOR",
    "sku": "NOR-011",
    "shortDesc": "Miroir LED architectural MARLOWE STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition ré",
    "description": "Miroir LED architectural MARLOWE STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "art-collection",
    "subcategory": "Arche",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/marlowe-studio-home-gym-1x1.webp?v=1788191666&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/marlowe-studio-medical-1x1.webp?v=1788191667&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/marlowe-studio-physio-1x1.webp?v=1788191666&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/marlowe-studio-wide-16x9.webp?v=1788122390&width=2048"
    ],
    "materials": "arched-mirror, commercial, diamond-clearvision, get-quote, industry-clinic, industry-fitting-room, industry-gym, industry-studio",
    "dimensions": "3",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "MARLOWE STUDIO",
        "shortDesc": "MARLOWE STUDIO is the large-format edition of Marlowe: a soft arch on a clean straight base. The front-lit design adds a subtle layer of light across ",
        "description": "MARLOWE STUDIO is the large-format edition of Marlowe: a soft arch on a clean straight base. The front-lit design adds a subtle layer of light across the face of the glass. Fully customizable: dimensions and configuration are built to your order. Diamond ClearVision, an extra-low-iron Belgian glass. Part of the Studio Line. Built to order and quoted per project. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "MARLOWE STUDIO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز MARLOWE STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع ت",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز MARLOWE STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 28,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "3",
        "sku": "CLR-MARLOW",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/marlowe-studio-home-gym-1x1.webp?v=1788191666&width=1360"
      }
    ]
  },
  {
    "idx": 11,
    "name": "EMIRA STUDIO",
    "slug": "emira-studio",
    "brand": "Maison NOOR",
    "sku": "NOR-012",
    "shortDesc": "Miroir LED architectural EMIRA STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition rési",
    "description": "Miroir LED architectural EMIRA STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "art-collection",
    "subcategory": "Sur Mesure",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/emira-studio-pilates-1x1.webp?v=1788191691&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/emira-studio-medical-1x1.webp?v=1788191692&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/emira-studio-physio-1x1.webp?v=1788191691&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/emira-studio-wide-16x9.webp?v=1788122391&width=2048"
    ],
    "materials": "commercial, diamond-clearvision, get-quote, industry-clinic, industry-gym, industry-studio, led-mirror, studio-line",
    "dimensions": "3",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "EMIRA STUDIO",
        "shortDesc": "EMIRA STUDIO is the large-format edition of EMIRA: a free-flowing organic silhouette, backlit so the glow follows the outline of the glass. Fully cust",
        "description": "EMIRA STUDIO is the large-format edition of EMIRA: a free-flowing organic silhouette, backlit so the glow follows the outline of the glass. Fully customizable: dimensions and configuration are built to your order. Frameless Belgian glass, backlit at 4000K. Part of the Studio Line. Built to order and quoted per project. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "EMIRA STUDIO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز EMIRA STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توص",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز EMIRA STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 29,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "3",
        "sku": "CLR-EMIRA-",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/emira-studio-pilates-1x1.webp?v=1788191691&width=1360"
      }
    ]
  },
  {
    "idx": 12,
    "name": "GIGI STUDIO",
    "slug": "gigi-studio",
    "brand": "Maison NOOR",
    "sku": "NOR-013",
    "shortDesc": "Miroir LED architectural GIGI STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résis",
    "description": "Miroir LED architectural GIGI STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "art-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/gigi-studio-reception-1x1.webp?v=1788191691&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/gigi-studio-reception-2-1x1.webp?v=1788191691&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/gigi-studio-wide-16x9.webp?v=1788122391&width=2048"
    ],
    "materials": "commercial, diamond-clearvision, get-quote, industry-clinic, industry-hotel, industry-retail, industry-studio, led-mirror",
    "dimensions": "3",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "GIGI STUDIO",
        "shortDesc": "GIGI STUDIO is the large-format edition of GIGI: a single circular form with one circular aperture, the wide bronze frosted outer holding a warm ring ",
        "description": "GIGI STUDIO is the large-format edition of GIGI: a single circular form with one circular aperture, the wide bronze frosted outer holding a warm ring around the glass. Backlit at 3000K, or plain with no LED. By Benoît Gérard. Fully customizable: dimensions and configuration are built to your order. Diamond ClearVision, an extra-low-iron Belgian glass over the bronze frosted outer. Part of the Studio Line. Built to order and quoted per project. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "GIGI STUDIO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز GIGI STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز GIGI STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 30,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "3",
        "sku": "CLR-GIGI-S",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/gigi-studio-reception-1x1.webp?v=1788191691&width=1360"
      }
    ]
  },
  {
    "idx": 13,
    "name": "STONE STUDIO",
    "slug": "stone-studio",
    "brand": "Maison NOOR",
    "sku": "NOR-014",
    "shortDesc": "Miroir LED architectural STONE STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition rési",
    "description": "Miroir LED architectural STONE STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "art-collection",
    "subcategory": "Organique",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/stone-studio-interior-1x1.webp?v=1788191691&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/stone-studio-wide-16x9.webp?v=1788122391&width=2048"
    ],
    "materials": "anti-fog, asymmetric-mirror, commercial, diamond-clearvision, get-quote, industry-clinic, industry-gym, industry-studio",
    "dimensions": "3",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "STONE STUDIO",
        "shortDesc": "STONE STUDIO is the large-format edition of STONE: an asymmetric form drawn from raw rock, frameless, backlit. Wave Motion control, anti-fog as standa",
        "description": "STONE STUDIO is the large-format edition of STONE: an asymmetric form drawn from raw rock, frameless, backlit. Wave Motion control, anti-fog as standard. Fully customizable: dimensions and configuration are built to your order. Diamond ClearVision, an extra-low-iron Belgian glass. Part of the Studio Line. Built to order and quoted per project. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "STONE STUDIO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز STONE STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توص",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز STONE STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 31,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "3",
        "sku": "CLR-STONE-",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/stone-studio-interior-1x1.webp?v=1788191691&width=1360"
      }
    ]
  },
  {
    "idx": 14,
    "name": "PEBBLE STUDIO",
    "slug": "pebble-studio",
    "brand": "Maison NOOR",
    "sku": "NOR-015",
    "shortDesc": "Miroir LED architectural PEBBLE STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition rés",
    "description": "Miroir LED architectural PEBBLE STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "art-collection",
    "subcategory": "Organique",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/pebble-studio-yoga-1x1.webp?v=1788191692&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/pebble-studio-wide-16x9.webp?v=1788122391&width=2048"
    ],
    "materials": "asymmetric-mirror, commercial, diamond-clearvision, frosted-frame, get-quote, industry-clinic, industry-gym, industry-studio",
    "dimensions": "3",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "PEBBLE STUDIO",
        "shortDesc": "PEBBLE STUDIO is the large-format edition of PEBBLE: an organic silhouette drawn from river stones, frameless, its frosted edge lighting as a soft amb",
        "description": "PEBBLE STUDIO is the large-format edition of PEBBLE: an organic silhouette drawn from river stones, frameless, its frosted edge lighting as a soft ambient rim. Standard LED, or Wave Motion with Tri-Temp control. Fully customizable: dimensions and configuration are built to your order. Diamond ClearVision, an extra-low-iron Belgian glass. Part of the Studio Line. Built to order and quoted per project. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "PEBBLE STUDIO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز PEBBLE STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع تو",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز PEBBLE STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 32,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "3",
        "sku": "CLR-PEBBLE",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/pebble-studio-yoga-1x1.webp?v=1788191692&width=1360"
      }
    ]
  },
  {
    "idx": 15,
    "name": "COMO STUDIO",
    "slug": "como-studio",
    "brand": "Maison NOOR",
    "sku": "NOR-016",
    "shortDesc": "Miroir LED architectural COMO STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résis",
    "description": "Miroir LED architectural COMO STUDIO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "art-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/como-studio-pilates-1x1.webp?v=1788191692&width=1360",
      "https://www.clariscompany.com/cdn/shop/files/como-studio-wide-16x9.webp?v=1788122392&width=2048"
    ],
    "materials": "commercial, diamond-clearvision, get-quote, industry-clinic, industry-gym, industry-studio, led-mirror, round-mirror",
    "dimensions": "3",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "COMO STUDIO",
        "shortDesc": "COMO STUDIO is the large-format edition of COMO: a slightly offset round form with softly illuminated edges tracing the perimeter. Hardwired, in three",
        "description": "COMO STUDIO is the large-format edition of COMO: a slightly offset round form with softly illuminated edges tracing the perimeter. Hardwired, in three colour temperatures. Fully customizable: dimensions and configuration are built to your order. Diamond ClearVision, an extra-low-iron Belgian glass on a Euro polished edge. Part of the Studio Line. Built to order and quoted per project. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "COMO STUDIO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز COMO STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز COMO STUDIO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 33,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "3",
        "sku": "CLR-COMO-S",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/como-studio-pilates-1x1.webp?v=1788191692&width=1360"
      }
    ]
  },
  {
    "idx": 16,
    "name": "ANIMA",
    "slug": "anima",
    "brand": "Maison NOOR",
    "sku": "NOR-017",
    "shortDesc": "Miroir LED architectural ANIMA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural ANIMA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/animA.jpg?v=1788633597&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/ANIMA_closeup_1738331645.jpg?v=1788633596&width=1950"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, industry-gym, led-mirror, vanity-mirror",
    "dimensions": "6",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "ANIMA",
        "shortDesc": "ANIMA wraps a frosted frame around a soft white backlight. The frosting spreads the LED into a calm, even glow; the glass stays sharp and clear inside",
        "description": "ANIMA wraps a frosted frame around a soft white backlight. The frosting spreads the LED into a calm, even glow; the glass stays sharp and clear inside it. A plain rectangle that lights a room well. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "ANIMA",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز ANIMA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز ANIMA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 34,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "6",
        "sku": "CLR-ANIMA",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/animA.jpg?v=1788633597&width=2000"
      }
    ]
  },
  {
    "idx": 17,
    "name": "VIVO",
    "slug": "vivo",
    "brand": "Maison NOOR",
    "sku": "NOR-018",
    "shortDesc": "[FROM] Miroir LED architectural VIVO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural VIVO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 25500,
    "compareAtPrice": null,
    "categorySlug": "gemini-collection",
    "subcategory": "Rectangulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/vivo-square-01.webp?v=1779884690&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/vivo-square-02.webp?v=1779884690&width=1792",
      "https://www.clariscompany.com/cdn/shop/files/vivo-square-03.webp?v=1779884690&width=1933",
      "https://www.clariscompany.com/cdn/shop/files/vivo-living-wide-16x9.webp?v=1788573780&width=2400"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, home-living, led-mirror, vanity-mirror",
    "dimensions": "76\" × 26\" / Triple Ø 22\" apertures",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "VIVO",
        "shortDesc": "[FROM] True to its name, VIVO animates the wall. Three circular mirrors within a single horizontal form, their rhythm shifting with the light and the angle y",
        "description": "True to its name, VIVO animates the wall. Three circular mirrors within a single horizontal form, their rhythm shifting with the light and the angle you see them from. The collection's most dynamic piece. Bronze Frosted Belgian glass over a Diamond ClearVision mirror. Backlit at 3000K, or unlit. By Benoît Gérard for the Gemini Collection. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "VIVO",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز VIVO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز VIVO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 2,
    "rating": 4.9,
    "reviewCount": 35,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "76\" × 26\" / Triple Ø 22\" apertures / Bronze Frosted / NO LED",
        "finishHex": "#000000",
        "size": "76\" × 26\" / Triple Ø 22\" apertures",
        "sku": "VIV-7626-M22-BF",
        "price": 25500,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/vivo-square-01.webp?v=1779884690&width=2000"
      },
      {
        "name": "76\" × 26\" / Triple Ø 22\" apertures / Bronze Frosted / 3000K",
        "finishHex": "#C8961E",
        "size": "76\" × 26\" / Triple Ø 22\" apertures / Bronze Frosted / 3000K",
        "sku": "VIV-7626-M22-BF-L3K",
        "price": 28000,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/vivo-square-02.webp?v=1779884690&width=1792"
      }
    ]
  },
  {
    "idx": 18,
    "name": "VITA",
    "slug": "vita",
    "brand": "Maison NOOR",
    "sku": "NOR-019",
    "shortDesc": "Miroir LED architectural VITA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural VITA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 11000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/WEB_vita_gallery_web-radiance-vita-ribbed-travertine-gallery-square-v1_1x1_3d324486-7ad8-4051-8ad3-e2baf7605066.webp?v=1793824024&width=1254",
      "https://www.clariscompany.com/cdn/shop/files/WEB_vita_gallery_web-radiance-vita-ink-navy-plaster-alcove-lights-low-truesha_1x1_78f5c365-9748-4d23-a927-7c57acd2bfde.webp?v=1794256800&width=2400",
      "https://www.clariscompany.com/cdn/shop/files/WEB_vita_gallery_web-radiance-vita-ribbed-travertine-band-detail-portrait-v1_1x1_ecb06d80-632d-485f-818e-37886353f3f1.webp?v=1793824024&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/WEB_radiance_vita-travertine-threequarter-lateafternoon_v1-b.png?v=1789159036&width=2048"
    ],
    "materials": "anti-fog, bathroom-mirror, diamond-clearvision, get-quote, home-living, industry-gym, led-mirror, rectangle-mirror",
    "dimensions": "26\"x44\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "VITA",
        "shortDesc": "VITA is soft in shape and precise in design. Rounded corners give it a gentle profile, and a slim frosted inner band keeps the backlight contained on ",
        "description": "VITA is soft in shape and precise in design. Rounded corners give it a gentle profile, and a slim frosted inner band keeps the backlight contained on the glass as a clean line of structure. Tri-Temp colour switching, Wave Motion control, anti-fog. Vertical format. Diamond ClearVision, an extra-low-iron Belgian glass, for a reflection with no green cast. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "VITA",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز VITA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز VITA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 36,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "26\"x44\"",
        "finishHex": "#000000",
        "size": "26\"x44\"",
        "sku": "VIT-2644-D-L3TWMAF",
        "price": 11000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/WEB_vita_gallery_web-radiance-vita-ribbed-travertine-gallery-square-v1_1x1_3d324486-7ad8-4051-8ad3-e2baf7605066.webp?v=1793824024&width=1254"
      }
    ]
  },
  {
    "idx": 19,
    "name": "Valentino",
    "slug": "valentino",
    "brand": "Maison NOOR",
    "sku": "NOR-020",
    "shortDesc": "Miroir LED architectural Valentino façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résista",
    "description": "Miroir LED architectural Valentino façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/VALENTINO.jpg?v=1788633671&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/valentino2.jpg?v=1788633671&width=1000"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, vanity-mirror",
    "dimensions": "5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "Valentino",
        "shortDesc": "VALENTINO keeps to clean lines and a softly glowing inner frame. Nothing extra, nothing missing. The inner LED border outlines the mirror with precisi",
        "description": "VALENTINO keeps to clean lines and a softly glowing inner frame. Nothing extra, nothing missing. The inner LED border outlines the mirror with precision; rounded corners soften the structure. Front-lit and backlit together. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "Valentino",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز Valentino مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل ",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز Valentino مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 37,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "5",
        "sku": "CLR-VALENT",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/VALENTINO.jpg?v=1788633671&width=2000"
      }
    ]
  },
  {
    "idx": 20,
    "name": "SOUL",
    "slug": "soul",
    "brand": "Maison NOOR",
    "sku": "NOR-021",
    "shortDesc": "[FROM] Miroir LED architectural SOUL façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural SOUL façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 15000,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/soul-square-02.webp?v=1779847207&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/soul-anchor.webp?v=1785971654&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/soul-square-01.webp?v=1779847207&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/soul-square-03.webp?v=1779847207&width=1024"
    ],
    "materials": "anti-fog, bathroom-mirror, diamond-clearvision, industry-gym, industry-studio, led-mirror, rectangle-mirror, vanity-mirror",
    "dimensions": "30\" x 60\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "SOUL",
        "shortDesc": "[FROM] SOUL pairs rounded corners with a soft frosted edge that gives off an even, white glow. Backlit, gentle, balanced. Wave Motion control and anti-fog ca",
        "description": "SOUL pairs rounded corners with a soft frosted edge that gives off an even, white glow. Backlit, gentle, balanced. Wave Motion control and anti-fog carry the daily routine. A Tri-Temp version is available. Vertical format. Diamond ClearVision, an extra-low-iron Belgian glass, so the reflection stays clean and sharp. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "SOUL",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز SOUL مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز SOUL مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 38,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "30\" x 60\" / 4000K",
        "finishHex": "#000000",
        "size": "30\" x 60\"",
        "sku": "SOU-3060-D-L4KWMAF",
        "price": 15000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/soul-square-02.webp?v=1779847207&width=1024"
      },
      {
        "name": "30\" x 60\" / Tri-Temp",
        "finishHex": "#C8961E",
        "size": "30\" x 60\" / Tri-Temp",
        "sku": "SOU-3060-D-L3TWMAF",
        "price": 16000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/soul-anchor.webp?v=1785971654&width=2000"
      }
    ]
  },
  {
    "idx": 21,
    "name": "Solenne",
    "slug": "solenne",
    "brand": "Maison NOOR",
    "sku": "NOR-022",
    "shortDesc": "Miroir LED architectural Solenne façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistant",
    "description": "Miroir LED architectural Solenne façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Ovale / Capsule",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/WEB_solenne_vanity-01_v1.webp?v=1786022548&width=1122",
      "https://www.clariscompany.com/cdn/shop/files/solenne-bathroom-vanity-02-portrait.webp?v=1786022551&width=1600",
      "https://www.clariscompany.com/cdn/shop/files/Solenne.png?v=1788633671&width=1024"
    ],
    "materials": "bathroom-mirror, capsule-mirror, diamond-clearvision, get-quote, led-mirror, vanity-mirror",
    "dimensions": "7",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "Solenne",
        "shortDesc": "SOLENNE pairs a capsule form with front-facing LED light, so the light lands on the face. Frameless, calm, and exact. Made to order through Concept St",
        "description": "SOLENNE pairs a capsule form with front-facing LED light, so the light lands on the face. Frameless, calm, and exact. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "Solenne",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز Solenne مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لج",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز Solenne مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 39,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "7",
        "sku": "CLR-SOLENN",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/WEB_solenne_vanity-01_v1.webp?v=1786022548&width=1122"
      }
    ]
  },
  {
    "idx": 22,
    "name": "Solara",
    "slug": "solara",
    "brand": "Maison NOOR",
    "sku": "NOR-023",
    "shortDesc": "[FROM] Miroir LED architectural Solara façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante",
    "description": "Miroir LED architectural Solara façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 15000,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Ovale / Capsule",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/solara-square-02.webp?v=1779847206&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/solara-square-01.webp?v=1779847206&width=1254",
      "https://www.clariscompany.com/cdn/shop/files/solara-square-03.webp?v=1779847206&width=1122",
      "https://www.clariscompany.com/cdn/shop/files/solara-square-04.webp?v=1779847206&width=1122"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, home-living, industry-fitting-room, industry-retail, industry-studio, led-mirror, rectangle-mirror",
    "dimensions": "23.5x67 | 25.5x75",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "Solara",
        "shortDesc": "[FROM] SOLARA draws a slender capsule in slim black matte aluminum. The frame sits proud of the glass, and the backlight behind it washes the wall while trac",
        "description": "SOLARA draws a slender capsule in slim black matte aluminum. The frame sits proud of the glass, and the backlight behind it washes the wall while tracing the inner edge of the frame. Black Matte standard; other frame colours on request. Diamond ClearVision, an extra-low-iron Belgian glass, for true colour at the outfit check. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "Solara",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز Solara مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجم",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز Solara مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 2,
    "rating": 4.9,
    "reviewCount": 40,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "23.5x67 / Black Matte",
        "finishHex": "#000000",
        "size": "23.5x67",
        "sku": "SOL-235670-D-L4K-BMT",
        "price": 15000,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/solara-square-02.webp?v=1779847206&width=2000"
      },
      {
        "name": "25.5x75 / Black Matte",
        "finishHex": "#C8961E",
        "size": "25.5x75",
        "sku": "SOL-255750-D-L4K-BMT",
        "price": 18500,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/solara-square-01.webp?v=1779847206&width=1254"
      }
    ]
  },
  {
    "idx": 23,
    "name": "Sensa",
    "slug": "sensa",
    "brand": "Maison NOOR",
    "sku": "NOR-024",
    "shortDesc": "Miroir LED architectural Sensa façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural Sensa façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/sensa.png?v=1788633672&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/SENSA_1_5c86423e-fe6b-4217-80f4-33ec5ade812a.jpg?v=1788633671&width=2000"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, round-mirror, vanity-mirror",
    "dimensions": "5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "Sensa",
        "shortDesc": "SENSA is a round mirror, frameless and backlit. The glow sits behind the glass and leaves the face clean. Calm and simple. Made to order through Conce",
        "description": "SENSA is a round mirror, frameless and backlit. The glow sits behind the glass and leaves the face clean. Calm and simple. Made to order through Concept Studio: diameter, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "Sensa",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز Sensa مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز Sensa مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 41,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "5",
        "sku": "CLR-SENSA",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/sensa.png?v=1788633672&width=1024"
      }
    ]
  },
  {
    "idx": 24,
    "name": "PULSE DECOR",
    "slug": "pulse-decor",
    "brand": "Maison NOOR",
    "sku": "NOR-025",
    "shortDesc": "Miroir LED architectural PULSE DECOR façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résis",
    "description": "Miroir LED architectural PULSE DECOR façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 22000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/pulse-decor-square-02.webp?v=1779847171&width=1933"
    ],
    "materials": "arched-mirror, bathroom-mirror, diamond-clearvision, home-living, industry-fitting-room, industry-restaurant, led-mirror, vanity-mirror",
    "dimensions": "26\" x 72\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "PULSE DECOR",
        "shortDesc": "PULSE DECOR takes the PULSE silhouette to full length: a tall arched mirror, frameless, backlit around the full perimeter. Hardwired, vertical. The ba",
        "description": "PULSE DECOR takes the PULSE silhouette to full length: a tall arched mirror, frameless, backlit around the full perimeter. Hardwired, vertical. The backlight gives true colour at the daily look. Diamond ClearVision, an extra-low-iron Belgian glass. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "PULSE DECOR",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز PULSE DECOR مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز PULSE DECOR مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 2,
    "rating": 4.9,
    "reviewCount": 42,
    "isFeatured": true,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "26\" x 72\"",
        "finishHex": "#000000",
        "size": "26\" x 72\"",
        "sku": "PUD-2672-D-L4K",
        "price": 22000,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/pulse-decor-square-02.webp?v=1779847171&width=1933"
      }
    ]
  },
  {
    "idx": 25,
    "name": "PULSE",
    "slug": "pulse",
    "brand": "Maison NOOR",
    "sku": "NOR-026",
    "shortDesc": "[FROM] Miroir LED architectural PULSE façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural PULSE façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 11900,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Arche",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/PULSE.png?v=1788633673&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/PULSE_2026-07-31_P2.jpg?v=1788633671&width=1080",
      "https://www.clariscompany.com/cdn/shop/files/WK2026-25_PLASTER_Pulse_angleR_low_v1.png?v=1788633676&width=1797",
      "https://www.clariscompany.com/cdn/shop/files/pulse-bathroom-fluted-01-portrait.webp?v=1785960530&width=2000"
    ],
    "materials": "anti-fog, bathroom-mirror, diamond-clearvision, led-mirror, rectangle-mirror, vanity-mirror, wave-motion-sensor",
    "dimensions": "24\" × 72\" | 24\" × 60\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "PULSE",
        "shortDesc": "[FROM] PULSE is a tall mirror with a U-shaped cut that opens the body of the glass and centres the wall. Backlit, the glow follows the cut and the outline to",
        "description": "PULSE is a tall mirror with a U-shaped cut that opens the body of the glass and centres the wall. Backlit, the glow follows the cut and the outline together. Wave Motion control, anti-fog, dimmable. Offered with Tri-Temp colour switching. Vertical only. Diamond ClearVision, an extra-low-iron Belgian glass. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "PULSE",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز PULSE مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز PULSE مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 18,
    "isFeatured": true,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "4000K / 24\" × 72\"",
        "finishHex": "#000000",
        "size": "24\" × 72\"",
        "sku": "PUL-2472-D-L4KWMAF",
        "price": 17000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/PULSE.png?v=1788633673&width=2000"
      },
      {
        "name": "3000K / 24\" × 60\"",
        "finishHex": "#C8961E",
        "size": "24\" × 60\"",
        "sku": "PUL-2460-D-L3KWMAF",
        "price": 15500,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/PULSE_2026-07-31_P2.jpg?v=1788633671&width=1080"
      },
      {
        "name": "Tri-Temp / 24\" × 72\"",
        "finishHex": "#F7F7F7",
        "size": "Tri-Temp / 24\" × 72\"",
        "sku": "PUL-2472-D-L3TWMAF",
        "price": 18000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/WK2026-25_PLASTER_Pulse_angleR_low_v1.png?v=1788633676&width=1797"
      }
    ]
  },
  {
    "idx": 26,
    "name": "PEBBLE",
    "slug": "pebble",
    "brand": "Maison NOOR",
    "sku": "NOR-027",
    "shortDesc": "[FROM] Miroir LED architectural PEBBLE façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante",
    "description": "Miroir LED architectural PEBBLE façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 10000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Organique",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/pebble-square-01.webp?v=1779847170&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/pebble-square-02.webp?v=1779847169&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/WEB_pebble_gallery_calacatta-viola-concrete-vanity_1x1_bba11f8d-d4a2-43e5-8ac8-cc90276212d4.webp?v=1790040020&width=1080",
      "https://www.clariscompany.com/cdn/shop/files/pebble-square-03.webp?v=1779847170&width=1340"
    ],
    "materials": "asymmetric-mirror, bathroom-mirror, diamond-clearvision, frosted-frame, led-mirror, vanity-mirror, wave-motion-sensor",
    "dimensions": "25.5x41",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "PEBBLE",
        "shortDesc": "[FROM] PEBBLE is a freeform silhouette drawn from a river stone. A frosted band runs the full outline and is lit from behind, so the glow comes off the glass",
        "description": "PEBBLE is a freeform silhouette drawn from a river stone. A frosted band runs the full outline and is lit from behind, so the glow comes off the glass as a continuous ring. The universal mount lets it hang in four positions. Standard build with a wall switch, or the Sensor build with Wave Motion, dimming, and Tri-Temp colour switching. Diamond ClearVision, an extra-low-iron Belgian glass. One size, 25.5\" × 41\", in stock and ships within 2 to 3 business days. Other sizes are built to order throug",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "PEBBLE",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز PEBBLE مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجم",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز PEBBLE مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 19,
    "isFeatured": true,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "25.5x41 / Standard / 5000K",
        "finishHex": "#000000",
        "size": "25.5x41",
        "sku": "PEB-255410-D-U-L5K",
        "price": 10000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/pebble-square-01.webp?v=1779847170&width=2000"
      },
      {
        "name": "25.5x41 / Standard / 4000K",
        "finishHex": "#C8961E",
        "size": "25.5x41 / Standard / 4000K",
        "sku": "PEB-255410-D-U-L4K",
        "price": 10400,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/pebble-square-02.webp?v=1779847169&width=2000"
      },
      {
        "name": "25.5x41 / Standard / 3000K",
        "finishHex": "#F7F7F7",
        "size": "25.5x41 / Standard / 3000K",
        "sku": "PEB-255410-D-U-L3K",
        "price": 10400,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/WEB_pebble_gallery_calacatta-viola-concrete-vanity_1x1_bba11f8d-d4a2-43e5-8ac8-cc90276212d4.webp?v=1790040020&width=1080"
      }
    ]
  },
  {
    "idx": 27,
    "name": "ORSO",
    "slug": "orso",
    "brand": "Maison NOOR",
    "sku": "NOR-028",
    "shortDesc": "Miroir LED architectural ORSO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural ORSO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 10000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/orso-square-01.webp?v=1779847169&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/orso-square-02.webp?v=1779847169&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/orso-square-03.webp?v=1779847169&width=1340",
      "https://www.clariscompany.com/cdn/shop/files/orso-calacattaviola-2k-1x1.png?v=1788633678&width=2160"
    ],
    "materials": "anti-fog, bathroom-mirror, diamond-clearvision, led-mirror, round-mirror, vanity-mirror, wave-motion-sensor",
    "dimensions": "32",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "ORSO",
        "shortDesc": "ORSO is a precise circle defined by fine radial lines, softly backlit. The pattern catches the light and gives the round a sculptural presence without",
        "description": "ORSO is a precise circle defined by fine radial lines, softly backlit. The pattern catches the light and gives the round a sculptural presence without taking over the wall. Graphic from across the room, architectural up close. Wave Motion control, anti-fog, dimmable. Frameless, on a keyhole mount. Diamond ClearVision, an extra-low-iron Belgian glass. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "ORSO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز ORSO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز ORSO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 20,
    "isFeatured": true,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "32 / 5000K",
        "finishHex": "#000000",
        "size": "32",
        "sku": "ORS-32-D-L5KWMAF",
        "price": 10000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/orso-square-01.webp?v=1779847169&width=2000"
      },
      {
        "name": "32 / 4000K",
        "finishHex": "#C8961E",
        "size": "32 / 4000K",
        "sku": "ORS-32-D-L4KWMAF",
        "price": 10000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/orso-square-02.webp?v=1779847169&width=2000"
      },
      {
        "name": "32 / 3000K",
        "finishHex": "#F7F7F7",
        "size": "32 / 3000K",
        "sku": "ORS-32-D-L3KWMAF",
        "price": 10000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/orso-square-03.webp?v=1779847169&width=1340"
      }
    ]
  },
  {
    "idx": 28,
    "name": "ORO Light",
    "slug": "oro-light",
    "brand": "Maison NOOR",
    "sku": "NOR-029",
    "shortDesc": "[FROM] Miroir LED architectural ORO Light façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résista",
    "description": "Miroir LED architectural ORO Light façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 9500,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rectangulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/oro-light-square-01.webp?v=1779847167&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/oro-light-square-02.webp?v=1779847166&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/oro-light-square-03.webp?v=1779847167&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/oro-light-square-04.webp?v=1779847167&width=2000"
    ],
    "materials": "anti-fog, bathroom-mirror, diamond-clearvision, led-mirror, rectangle-mirror, vanity-mirror, wave-motion-sensor",
    "dimensions": "24x32 | 36x30",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "ORO Light",
        "shortDesc": "[FROM] ORO LIGHT is the warm one: a thin gold powder-coated aluminum frame holding a backlit mirror. Wave Motion control, anti-fog, dimmable. The metallic go",
        "description": "ORO LIGHT is the warm one: a thin gold powder-coated aluminum frame holding a backlit mirror. Wave Motion control, anti-fog, dimmable. The metallic gold powder coat carries warmth without the upkeep of solid brass. Diamond ClearVision, an extra-low-iron Belgian glass. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "ORO Light",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز ORO Light مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل ",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز ORO Light مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 21,
    "isFeatured": true,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "24x32 / 5000K",
        "finishHex": "#000000",
        "size": "24x32",
        "sku": "ORO-2432-D-L5KWMAF-GLD",
        "price": 9500,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/oro-light-square-01.webp?v=1779847167&width=2000"
      },
      {
        "name": "24x32 / 4000K",
        "finishHex": "#C8961E",
        "size": "36x30",
        "sku": "ORO-2432-D-L4KWMAF-GLD",
        "price": 9900,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/oro-light-square-02.webp?v=1779847166&width=2000"
      },
      {
        "name": "24x32 / 3000K",
        "finishHex": "#F7F7F7",
        "size": "24x32 / 3000K",
        "sku": "ORO-2432-D-L3KWMAF-GLD",
        "price": 9900,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/oro-light-square-03.webp?v=1779847167&width=2000"
      }
    ]
  },
  {
    "idx": 29,
    "name": "OPUS",
    "slug": "opus",
    "brand": "Maison NOOR",
    "sku": "NOR-030",
    "shortDesc": "Miroir LED architectural OPUS façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural OPUS façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 15500,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Arche",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/opus-square-01.webp?v=1779847166&width=1933",
      "https://www.clariscompany.com/cdn/shop/files/opus-square-02.webp?v=1779847166&width=2000"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, home-living, led-mirror, rectangle-mirror, vanity-mirror, wardrobe-mirrors",
    "dimensions": "24\" x 67\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "OPUS",
        "shortDesc": "OPUS is a full-length rectangle in slim black matte aluminum with softened corners. The frame extends past the glass, and backlight at the top and bot",
        "description": "OPUS is a full-length rectangle in slim black matte aluminum with softened corners. The frame extends past the glass, and backlight at the top and bottom washes the wall inside that border. A quiet architectural outline. Hardwired, vertical. Diamond ClearVision, an extra-low-iron Belgian glass. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "OPUS",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز OPUS مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز OPUS مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 2,
    "rating": 4.9,
    "reviewCount": 22,
    "isFeatured": true,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "24\" x 67\"",
        "finishHex": "#000000",
        "size": "24\" x 67\"",
        "sku": "OPU-2467-D-L4K-BMT",
        "price": 15500,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/opus-square-01.webp?v=1779847166&width=1933"
      }
    ]
  },
  {
    "idx": 30,
    "name": "NORMA",
    "slug": "norma",
    "brand": "Maison NOOR",
    "sku": "NOR-031",
    "shortDesc": "Miroir LED architectural NORMA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural NORMA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Sur Mesure",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/NORMANIGHT.jpg?v=1788633671&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/NORMADAY.jpg?v=1788633671&width=2000"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, vanity-mirror",
    "dimensions": "8",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "NORMA",
        "shortDesc": "NORMA lights evenly from both sides. Two vertical front-lit bands give balanced light across the face, with no shadow on either cheek. The rectangle s",
        "description": "NORMA lights evenly from both sides. Two vertical front-lit bands give balanced light across the face, with no shadow on either cheek. The rectangle stays plain; the light does the work. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "NORMA",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز NORMA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز NORMA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 23,
    "isFeatured": true,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "8",
        "sku": "CLR-NORMA",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/NORMANIGHT.jpg?v=1788633671&width=2000"
      }
    ]
  },
  {
    "idx": 31,
    "name": "Nano Decor",
    "slug": "nano-decor",
    "brand": "Maison NOOR",
    "sku": "NOR-032",
    "shortDesc": "Miroir LED architectural Nano Decor façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résist",
    "description": "Miroir LED architectural Nano Decor façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Sur Mesure",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/NanoDecor.jpg?v=1788633671&width=2000"
    ],
    "materials": "diamond-clearvision, get-quote, home-living, led-mirror",
    "dimensions": "5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "Nano Decor",
        "shortDesc": "NANO DECOR is the NANO form with a soft backlight along one edge. Quiet, even light on a clean rectangle. Made to order through Concept Studio: dimens",
        "description": "NANO DECOR is the NANO form with a soft backlight along one edge. Quiet, even light on a clean rectangle. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "Nano Decor",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز Nano Decor مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز Nano Decor مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 24,
    "isFeatured": true,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "5",
        "sku": "CLR-NANO-D",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/NanoDecor.jpg?v=1788633671&width=2000"
      }
    ]
  },
  {
    "idx": 32,
    "name": "NANO",
    "slug": "nano",
    "brand": "Maison NOOR",
    "sku": "NOR-033",
    "shortDesc": "Miroir LED architectural NANO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural NANO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Organique",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/NANONIGHT.jpg?v=1788633634&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/NANODAY.jpg?v=1788633671&width=2000"
    ],
    "materials": "asymmetric-mirror, bathroom-mirror, diamond-clearvision, get-quote, led-mirror, vanity-mirror",
    "dimensions": "7",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "NANO",
        "shortDesc": "NANO carries a full-height backlight along one edge, washing the wall on that side in a soft, even glow. The asymmetry gives a plain rectangle a direc",
        "description": "NANO carries a full-height backlight along one edge, washing the wall on that side in a soft, even glow. The asymmetry gives a plain rectangle a direction. Clean, contemporary, unfussy. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "NANO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز NANO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز NANO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 25,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "7",
        "sku": "CLR-NANO",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/NANONIGHT.jpg?v=1788633634&width=2000"
      }
    ]
  },
  {
    "idx": 33,
    "name": "MORENO",
    "slug": "moreno",
    "brand": "Maison NOOR",
    "sku": "NOR-034",
    "shortDesc": "[FROM] Miroir LED architectural MORENO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante",
    "description": "Miroir LED architectural MORENO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 8300,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/moreno-square-01.webp?v=1779847117&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/moreno-square-02.webp?v=1779847117&width=1122",
      "https://www.clariscompany.com/cdn/shop/files/WEB_moreno_gallery_web-radiance-moreno-city-dusk-stone-vanity-v2_1x1_7fc8f1d5-038e-4027-89db-af9629ece861.webp?v=1790343958&width=1086",
      "https://www.clariscompany.com/cdn/shop/files/WEB_moreno_gallery_web-radiance-moreno-frosted-edge-closeup-v2_1x1_4133c6d4-cc03-4815-9f68-6620784cf4ca.webp?v=1790343958&width=1024"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, frosted-frame, led-mirror, rectangle-mirror, vanity-mirror, wave-motion-sensor",
    "dimensions": "24x32 | 36x30",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "MORENO",
        "shortDesc": "[FROM] MORENO is a clean rectangle with a frosted, light-carrying edge. Backlit, the frosted border spreads the LED into a slim, even halo around the glass. ",
        "description": "MORENO is a clean rectangle with a frosted, light-carrying edge. Backlit, the frosted border spreads the LED into a slim, even halo around the glass. Wave Motion control keeps the surface free of fingerprints. Dimmable. Tidy proportions, nothing extra. Diamond ClearVision, an extra-low-iron Belgian glass, so the reflection carries no green cast. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "MORENO",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز MORENO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجم",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز MORENO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 26,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "24x32",
        "finishHex": "#000000",
        "size": "24x32",
        "sku": "MOR-2432-D-L4KWM",
        "price": 8300,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/moreno-square-01.webp?v=1779847117&width=2000"
      },
      {
        "name": "36x30",
        "finishHex": "#C8961E",
        "size": "36x30",
        "sku": "MOR-3630-D-L4KWM",
        "price": 9000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/moreno-square-02.webp?v=1779847117&width=1122"
      }
    ]
  },
  {
    "idx": 34,
    "name": "MOON",
    "slug": "moon",
    "brand": "Maison NOOR",
    "sku": "NOR-035",
    "shortDesc": "Miroir LED architectural MOON façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural MOON façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/moon3_ecca682f-8325-4391-8bc6-69720d84fa2c.png?v=1788633635&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/moon_8b5a93c8-9454-4349-8457-08b351bb1c6a.jpg?v=1788633634&width=1590",
      "https://www.clariscompany.com/cdn/shop/files/moon2_14cd6abe-9ae7-4cec-bef4-4c7273b8fedb.jpg?v=1788633634&width=1590"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, round-mirror, vanity-mirror",
    "dimensions": "5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "MOON",
        "shortDesc": "MOON is a round mirror with a frosted frame that keeps the backlight even all the way around. Soft geometry, exact finish. A circle that does one thin",
        "description": "MOON is a round mirror with a frosted frame that keeps the backlight even all the way around. Soft geometry, exact finish. A circle that does one thing well. Made to order through Concept Studio: diameter, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "MOON",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز MOON مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز MOON مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 27,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "5",
        "sku": "CLR-MOON",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/moon3_ecca682f-8325-4391-8bc6-69720d84fa2c.png?v=1788633635&width=1024"
      }
    ]
  },
  {
    "idx": 35,
    "name": "Marlowe",
    "slug": "marlowe",
    "brand": "Maison NOOR",
    "sku": "NOR-036",
    "shortDesc": "Miroir LED architectural Marlowe façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistant",
    "description": "Miroir LED architectural Marlowe façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/Marlowe2.jpg?v=1788633634&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/Marlowe.jpg?v=1788633634&width=2000"
    ],
    "materials": "arched-mirror, bathroom-mirror, diamond-clearvision, get-quote, home-living, industry-fitting-room, led-mirror, vanity-mirror",
    "dimensions": "5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "Marlowe",
        "shortDesc": "MARLOWE is a soft arch on a clean straight base. Front-lit, the light lifts the face without competing with the room. It works quietly in the backgrou",
        "description": "MARLOWE is a soft arch on a clean straight base. Front-lit, the light lifts the face without competing with the room. It works quietly in the background or stands on its own. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "Marlowe",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز Marlowe مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لج",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز Marlowe مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 28,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "5",
        "sku": "CLR-MARLOW",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/Marlowe2.jpg?v=1788633634&width=2000"
      }
    ]
  },
  {
    "idx": 36,
    "name": "LUGO",
    "slug": "lugo",
    "brand": "Maison NOOR",
    "sku": "NOR-037",
    "shortDesc": "Miroir LED architectural LUGO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural LUGO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Sur Mesure",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/hf_20261013_025046_ab1e3825-b2aa-4d2b-9ea7-5ce61124a4d0.png?v=1791859940&width=2160",
      "https://www.clariscompany.com/cdn/shop/files/hf_20261013_024548_cb8d680d-7f98-4b06-ad19-5ad3cef8efe6.png?v=1791859941&width=2160",
      "https://www.clariscompany.com/cdn/shop/files/hf_20261013_024550_a5ff4e6d-58b4-4c00-b8dc-c8909c5a8425.png?v=1791859941&width=2160",
      "https://www.clariscompany.com/cdn/shop/files/hf_20261013_024553_7ba9b9a3-13e8-4bfa-aed4-f9140be77e6a.png?v=1791859941&width=2160"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, vanity-mirror",
    "dimensions": "9",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "LUGO",
        "shortDesc": "LUGO runs a single vertical line of light down the height of a tall rectangle. Front-lit, bright, and even. One alone, or two as a pair. Made to order",
        "description": "LUGO runs a single vertical line of light down the height of a tall rectangle. Front-lit, bright, and even. One alone, or two as a pair. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "LUGO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز LUGO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز LUGO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 29,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "9",
        "sku": "CLR-LUGO",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/hf_20261013_025046_ab1e3825-b2aa-4d2b-9ea7-5ce61124a4d0.png?v=1791859940&width=2160"
      }
    ]
  },
  {
    "idx": 37,
    "name": "LENATO",
    "slug": "lenato",
    "brand": "Maison NOOR",
    "sku": "NOR-038",
    "shortDesc": "Miroir LED architectural LENATO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante",
    "description": "Miroir LED architectural LENATO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 12000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/LENATOWITHLEDFRONT.png?v=1788633634&width=720"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, rectangle-mirror, vanity-mirror",
    "dimensions": "44\"x26\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "LENATO",
        "shortDesc": "LENATO is a rounded rectangle defined by a continuous line of front illumination. The light sits just inside the perimeter, framing the reflection wit",
        "description": "LENATO is a rounded rectangle defined by a continuous line of front illumination. The light sits just inside the perimeter, framing the reflection without a frame. Polished edges, softened corners, a quiet silhouette. Frameless. Diamond ClearVision, an extra-low-iron Belgian glass, with no green tint. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "LENATO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز LENATO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجم",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز LENATO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 2,
    "rating": 4.9,
    "reviewCount": 30,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "44\"x26\"",
        "finishHex": "#000000",
        "size": "44\"x26\"",
        "sku": "LEN-4426-D-L4K",
        "price": 12000,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/LENATOWITHLEDFRONT.png?v=1788633634&width=720"
      }
    ]
  },
  {
    "idx": 38,
    "name": "LEDA",
    "slug": "leda",
    "brand": "Maison NOOR",
    "sku": "NOR-039",
    "shortDesc": "[FROM] Miroir LED architectural LEDA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural LEDA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 19000,
    "compareAtPrice": null,
    "categorySlug": "gemini-collection",
    "subcategory": "Ovale / Capsule",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/leda-square-01.webp?v=1779884686&width=1856",
      "https://www.clariscompany.com/cdn/shop/files/leda-square-02.webp?v=1779884686&width=1792",
      "https://www.clariscompany.com/cdn/shop/files/leda-square-03.webp?v=1779884686&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/leda-square-04.webp?v=1779884686&width=1340"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, home-living, led-mirror, vanity-mirror",
    "dimensions": "60\" × 30\" | 78\" × 30\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "LEDA",
        "shortDesc": "[FROM] LEDA doesn't ask to be looked into. It asks to be looked at. The oval aperture sits off-centre within the pill body, a tension between the open and th",
        "description": "LEDA doesn't ask to be looked into. It asks to be looked at. The oval aperture sits off-centre within the pill body, a tension between the open and the solid that changes as you move through the room. As much object as mirror. Bronze Frosted Belgian glass over a Diamond ClearVision mirror. Backlit at 3000K, or unlit. Universal mount, vertical or horizontal. By Benoît Gérard for the Gemini Collection. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "LEDA",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز LEDA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز LEDA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 2,
    "rating": 4.9,
    "reviewCount": 31,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "60\" × 30\" / Bronze Frosted / NO LED",
        "finishHex": "#000000",
        "size": "60\" × 30\"",
        "sku": "LED-6030-M4426-BF",
        "price": 19000,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/leda-square-01.webp?v=1779884686&width=1856"
      },
      {
        "name": "60\" × 30\" / Bronze Frosted / 3000K",
        "finishHex": "#C8961E",
        "size": "78\" × 30\"",
        "sku": "LED-6030-M4426-BF-L3K",
        "price": 21500,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/leda-square-02.webp?v=1779884686&width=1792"
      },
      {
        "name": "78\" × 30\" / Bronze Frosted / NO LED",
        "finishHex": "#F7F7F7",
        "size": "78\" × 30\" / Bronze Frosted / NO LED",
        "sku": "LED-7830-M4426-BF",
        "price": 24000,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/leda-square-03.webp?v=1779884686&width=2000"
      }
    ]
  },
  {
    "idx": 39,
    "name": "JUMEAU",
    "slug": "jumeau",
    "brand": "Maison NOOR",
    "sku": "NOR-040",
    "shortDesc": "[FROM] Miroir LED architectural JUMEAU façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante",
    "description": "Miroir LED architectural JUMEAU façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 20000,
    "compareAtPrice": null,
    "categorySlug": "gemini-collection",
    "subcategory": "Arche",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/jumeau-square-01.webp?v=1779884631&width=1340",
      "https://www.clariscompany.com/cdn/shop/files/jumeau-square-02.webp?v=1779884631&width=1792",
      "https://www.clariscompany.com/cdn/shop/files/jumeau-square-04.webp?v=1779884631&width=1792",
      "https://www.clariscompany.com/cdn/shop/files/jumeau-double-vanity-wide-16x9.webp?v=1788573774&width=2400"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, home-living, led-mirror, vanity-mirror",
    "dimensions": "51\" × 26\" / Ø 22\" mirror | 60\" × 30\" / Ø 26\" mirror",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "JUMEAU",
        "shortDesc": "[FROM] JUMEAU is a single architectural form with two circular apertures. The bronze frosted finish gives the glass a warm, diffused quality that shifts with",
        "description": "JUMEAU is a single architectural form with two circular apertures. The bronze frosted finish gives the glass a warm, diffused quality that shifts with the light. Two openings hold the reflection; the frosted body holds the light. Bronze Frosted Belgian glass over a Diamond ClearVision mirror. Backlit at 3000K, or unlit. Horizontal. By Benoît Gérard for the Gemini Collection. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "JUMEAU",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز JUMEAU مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجم",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز JUMEAU مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 32,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "51\" × 26\" / Ø 22\" mirror / Bronze Frosted / NO LED",
        "finishHex": "#000000",
        "size": "51\" × 26\" / Ø 22\" mirror",
        "sku": "JUM-5126-M22-BF",
        "price": 20000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/jumeau-square-01.webp?v=1779884631&width=1340"
      },
      {
        "name": "51\" × 26\" / Ø 22\" mirror / Bronze Frosted / 3000K",
        "finishHex": "#C8961E",
        "size": "60\" × 30\" / Ø 26\" mirror",
        "sku": "JUM-5126-M22-BF-L3K",
        "price": 22500,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/jumeau-square-02.webp?v=1779884631&width=1792"
      },
      {
        "name": "60\" × 30\" / Ø 26\" mirror / Bronze Frosted / NO LED",
        "finishHex": "#F7F7F7",
        "size": "60\" × 30\" / Ø 26\" mirror / Bronze Frosted / NO LED",
        "sku": "JUM-6030-M26-BF",
        "price": 21500,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/jumeau-square-04.webp?v=1779884631&width=1792"
      }
    ]
  },
  {
    "idx": 40,
    "name": "Firenze",
    "slug": "firenze",
    "brand": "Maison NOOR",
    "sku": "NOR-041",
    "shortDesc": "Miroir LED architectural Firenze façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistant",
    "description": "Miroir LED architectural Firenze façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Sur Mesure",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/Firenze.jpg?v=1788633634&width=2000"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, vanity-mirror",
    "dimensions": "5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "Firenze",
        "shortDesc": "FIRENZE pairs a soft frosted border with a horizontal band of light that breaks into scattered points across the glass, like falling stardust. Backlit",
        "description": "FIRENZE pairs a soft frosted border with a horizontal band of light that breaks into scattered points across the glass, like falling stardust. Backlit at the border, front-lit through the band. The decorative one. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "Firenze",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز Firenze مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لج",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز Firenze مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 33,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "5",
        "sku": "CLR-FIRENZ",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/Firenze.jpg?v=1788633634&width=2000"
      }
    ]
  },
  {
    "idx": 41,
    "name": "EVOLUTION",
    "slug": "evolution",
    "brand": "Maison NOOR",
    "sku": "NOR-042",
    "shortDesc": "[FROM] Miroir LED architectural EVOLUTION façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résista",
    "description": "Miroir LED architectural EVOLUTION façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 12000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rectangulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/evolution-square-01.webp?v=1779847116&width=1340",
      "https://www.clariscompany.com/cdn/shop/files/evolution-square-02.webp?v=1779847116&width=1792",
      "https://www.clariscompany.com/cdn/shop/files/evolution-square-03.webp?v=1779847116&width=1340"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, frosted-frame, led-mirror, magnifier, rectangle-mirror, soft-touch, vanity-mirror",
    "dimensions": "47x23.5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "EVOLUTION",
        "shortDesc": "[FROM] Two lights, one mirror. EVOLUTION carries a 5x magnifier with its own front-lit LED ring beside a backlit main field. Soft-Touch control on the glass,",
        "description": "Two lights, one mirror. EVOLUTION carries a 5x magnifier with its own front-lit LED ring beside a backlit main field. Soft-Touch control on the glass, dimmable, frosted frame. The piece for the dressing routine. The magnifier handles the close work, skincare, shaving, brows, without a second piece on the counter. The frosted frame spreads the backlight into an even halo. Diamond ClearVision, an extra-low-iron Belgian glass. Horizontal format. Built to the size your project calls for. Crafted in ",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "EVOLUTION",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز EVOLUTION مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل ",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز EVOLUTION مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 34,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "47x23.5 / 5000K",
        "finishHex": "#000000",
        "size": "47x23.5",
        "sku": "EVO-470235-D-L5KSTMGL",
        "price": 12000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/evolution-square-01.webp?v=1779847116&width=1340"
      },
      {
        "name": "47x23.5 / 4000K",
        "finishHex": "#C8961E",
        "size": "47x23.5 / 4000K",
        "sku": "EVO-470235-D-L4KSTMGL",
        "price": 12400,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/evolution-square-02.webp?v=1779847116&width=1792"
      },
      {
        "name": "47x23.5 / 3000K",
        "finishHex": "#F7F7F7",
        "size": "47x23.5 / 3000K",
        "sku": "EVO-470235-D-L3KSTMGL",
        "price": 12400,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/evolution-square-03.webp?v=1779847116&width=1340"
      }
    ]
  },
  {
    "idx": 42,
    "name": "EMIRA",
    "slug": "emira",
    "brand": "Maison NOOR",
    "sku": "NOR-043",
    "shortDesc": "Miroir LED architectural EMIRA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural EMIRA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 16000,
    "compareAtPrice": null,
    "categorySlug": "art-collection",
    "subcategory": "Rectangulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/emira-square-01.webp?v=1779847115&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/emira-square-02.webp?v=1779847115&width=1086",
      "https://www.clariscompany.com/cdn/shop/files/emira-square-03.webp?v=1779847115&width=1086"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, home-living, led-mirror, vanity-mirror",
    "dimensions": "30\" x 48\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "EMIRA",
        "shortDesc": "EMIRA draws a free-flowing organic silhouette and lights it from behind. Art first, mirror second. A curve and a quiet glow in place of a clean rectan",
        "description": "EMIRA draws a free-flowing organic silhouette and lights it from behind. Art first, mirror second. A curve and a quiet glow in place of a clean rectangle. Frameless, on Diamond ClearVision, an extra-low-iron Belgian glass. Backlit, wall-mounted vertical or horizontal. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "EMIRA",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز EMIRA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز EMIRA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 2,
    "rating": 4.9,
    "reviewCount": 35,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "30\" x 48\"",
        "finishHex": "#000000",
        "size": "30\" x 48\"",
        "sku": "EMI-3048-D-L4K",
        "price": 16000,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/emira-square-01.webp?v=1779847115&width=2000"
      }
    ]
  },
  {
    "idx": 43,
    "name": "Elise",
    "slug": "elise",
    "brand": "Maison NOOR",
    "sku": "NOR-044",
    "shortDesc": "Miroir LED architectural Elise façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural Elise façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/elkise.png?v=1788633635&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/Elise.jpg?v=1788633633&width=736",
      "https://www.clariscompany.com/cdn/shop/files/Elise_editorial.png?v=1788633634&width=1024"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, round-mirror, vanity-mirror",
    "dimensions": "5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "Elise",
        "shortDesc": "ELISE draws a half-moon, a curve with a soft backlight tracing the arc. A quiet statement. Made to order through Concept Studio: dimensions, lighting,",
        "description": "ELISE draws a half-moon, a curve with a soft backlight tracing the arc. A quiet statement. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "Elise",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز Elise مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز Elise مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 36,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "5",
        "sku": "CLR-ELISE",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/elkise.png?v=1788633635&width=1024"
      }
    ]
  },
  {
    "idx": 44,
    "name": "DUO R",
    "slug": "duo-r",
    "brand": "Maison NOOR",
    "sku": "NOR-045",
    "shortDesc": "[FROM] Miroir LED architectural DUO R façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural DUO R façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 11000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Ovale / Capsule",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/duo-r-square-02.webp?v=1788633633&width=2400",
      "https://www.clariscompany.com/cdn/shop/files/duo-r-square-01.webp?v=1779847113&width=1254",
      "https://www.clariscompany.com/cdn/shop/files/duo-r-square-03.webp?v=1788633634&width=2400",
      "https://www.clariscompany.com/cdn/shop/files/duo-r-square-04.webp?v=1788633634&width=2400"
    ],
    "materials": "anti-fog, bathroom-mirror, diamond-clearvision, led-mirror, multi-touch-button, oval-mirror, vanity-mirror",
    "dimensions": "43*30*19",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "DUO R",
        "shortDesc": "[FROM] DUO R sets a second, smaller mirror beside the main one in a single frame, joined by a bevelled edge that catches light from every angle. Composition ",
        "description": "DUO R sets a second, smaller mirror beside the main one in a single frame, joined by a bevelled edge that catches light from every angle. Composition over symmetry. Backlit, anti-fog, dimmable, with a two-button touch control on the face. Choose Clear + Clear for a pure reflection, Clear + Graphite for warmth, or Graphite + Bronze for a deeper register. Diamond ClearVision, an extra-low-iron Belgian glass on the clear panels. Built to the size your project calls for. Crafted in Europe. Five-year",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "DUO R",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز DUO R مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز DUO R مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 37,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "43*30*19 / Clear + Graphite / 5000K",
        "finishHex": "#000000",
        "size": "43*30*19",
        "sku": "DUO-433019-DG-R-L5KMTAF",
        "price": 11000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/duo-r-square-02.webp?v=1788633633&width=2400"
      },
      {
        "name": "43*30*19 / Clear + Graphite / 4000K",
        "finishHex": "#C8961E",
        "size": "43*30*19 / Clear + Graphite / 4000K",
        "sku": "DUO-433019-DG-R-L4KMTAF",
        "price": 11400,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/duo-r-square-01.webp?v=1779847113&width=1254"
      },
      {
        "name": "43*30*19 / Clear + Graphite / 3000K",
        "finishHex": "#F7F7F7",
        "size": "43*30*19 / Clear + Graphite / 3000K",
        "sku": "DUO-433019-DG-R-L3KMTAF",
        "price": 11400,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/duo-r-square-03.webp?v=1788633634&width=2400"
      }
    ]
  },
  {
    "idx": 45,
    "name": "DIANO WHITE",
    "slug": "diano-white",
    "brand": "Maison NOOR",
    "sku": "NOR-046",
    "shortDesc": "[FROM] Miroir LED architectural DIANO WHITE façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résis",
    "description": "Miroir LED architectural DIANO WHITE façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 9500,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Ovale / Capsule",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/004_DIANO_001.jpg?v=1788633634&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/004_DIANO_002.jpg?v=1788633634&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/dianowhiteframe.png?v=1788633634&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/CATALOG_DIANO_WHITE_studio_square_frame-2.webp?v=1785982760&width=1254"
    ],
    "materials": "anti-fog, bathroom-mirror, diamond-clearvision, led-mirror, oval-mirror, vanity-mirror, wave-motion-sensor",
    "dimensions": "21.5 x 37.5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "DIANO WHITE",
        "shortDesc": "[FROM] DIANO WHITE is the lighter sibling: a slender pill in white matte stainless steel. Backlit, with Wave Motion control and anti-fog as standard. Dimmabl",
        "description": "DIANO WHITE is the lighter sibling: a slender pill in white matte stainless steel. Backlit, with Wave Motion control and anti-fog as standard. Dimmable. The white frame keeps the form architectural without weight. Diamond ClearVision, an extra-low-iron Belgian glass. Vertical format. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "DIANO WHITE",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز DIANO WHITE مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز DIANO WHITE مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 2,
    "rating": 4.9,
    "reviewCount": 38,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "21.5 x 37.5 / White Matte / 5000K",
        "finishHex": "#000000",
        "size": "21.5 x 37.5",
        "sku": "DIA-215375-D-L5KWMAF-WMT",
        "price": 9500,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/004_DIANO_001.jpg?v=1788633634&width=2000"
      },
      {
        "name": "21.5 x 37.5 / White Matte / 4000K",
        "finishHex": "#C8961E",
        "size": "21.5 x 37.5 / White Matte / 4000K",
        "sku": "DIA-215375-D-L4KWMAF-WMT",
        "price": 9900,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/004_DIANO_002.jpg?v=1788633634&width=2000"
      },
      {
        "name": "21.5 x 37.5 / White Matte / 3000K",
        "finishHex": "#F7F7F7",
        "size": "21.5 x 37.5 / White Matte / 3000K",
        "sku": "DIA-215375-D-L3KWMAF-WMT",
        "price": 9900,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/dianowhiteframe.png?v=1788633634&width=1024"
      }
    ]
  },
  {
    "idx": 46,
    "name": "DIANO BLACK",
    "slug": "diano",
    "brand": "Maison NOOR",
    "sku": "NOR-047",
    "shortDesc": "[FROM] Miroir LED architectural DIANO BLACK façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résis",
    "description": "Miroir LED architectural DIANO BLACK façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 10500,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Ovale / Capsule",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/WEB_diano_gallery_web-elegance-diano-black-shellstone-threequarter-portrait-v1_1x1_da8272a3-7524-4a6d-86b2-cd0a18a0d977.webp?v=1790040017&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/WEB_diano_gallery_web-elegance-diano-black-rosso-levanto-angled-v1_1x1_a2d8ca4c-b270-469d-8aa3-65f865e94d11.webp?v=1790040017&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/WEB_diano_gallery_web-elegance-diano-black-tiberio-v1_1x1_e7671c85-0850-49a2-8d44-59e1feb95c20.webp?v=1790040017&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/WEB_diano_gallery_web-elegance-diano-black-taj-mahal-angled-v1_1x1_efe388a1-6502-48be-a0d1-64570d7d8ed8.webp?v=1790040017&width=1024"
    ],
    "materials": "anti-fog, bathroom-mirror, diamond-clearvision, led-mirror, oval-mirror, vanity-mirror, wave-motion-sensor",
    "dimensions": "23.5 x 39.5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "DIANO BLACK",
        "shortDesc": "[FROM] DIANO is a slender pill in black matte stainless steel, calm and exact. Backlit, the frame holds a soft field of light against the wall. Wave Motion c",
        "description": "DIANO is a slender pill in black matte stainless steel, calm and exact. Backlit, the frame holds a soft field of light against the wall. Wave Motion control with anti-fog, or Soft Touch. Dimmable. The pill is architecture; the matte black is restraint. Diamond ClearVision, an extra-low-iron Belgian glass. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "DIANO BLACK",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز DIANO BLACK مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز DIANO BLACK مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 39,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "23.5 x 39.5 / 5000K / Wave Motion",
        "finishHex": "#000000",
        "size": "23.5 x 39.5",
        "sku": "DIA-235395-D-L5KWMAF-BMT",
        "price": 11500,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/WEB_diano_gallery_web-elegance-diano-black-shellstone-threequarter-portrait-v1_1x1_da8272a3-7524-4a6d-86b2-cd0a18a0d977.webp?v=1790040017&width=1024"
      },
      {
        "name": "23.5 x 39.5 / 4000K / Wave Motion",
        "finishHex": "#C8961E",
        "size": "23.5 x 39.5 / 4000K / Wave Motion",
        "sku": "DIA-235395-D-L4KWMAF-BMT",
        "price": 11500,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/WEB_diano_gallery_web-elegance-diano-black-rosso-levanto-angled-v1_1x1_a2d8ca4c-b270-469d-8aa3-65f865e94d11.webp?v=1790040017&width=1024"
      },
      {
        "name": "23.5 x 39.5 / 3000K / Wave Motion",
        "finishHex": "#F7F7F7",
        "size": "23.5 x 39.5 / 3000K / Wave Motion",
        "sku": "DIA-235395-D-L3KWMAF-BMT",
        "price": 11500,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/WEB_diano_gallery_web-elegance-diano-black-tiberio-v1_1x1_e7671c85-0850-49a2-8d44-59e1feb95c20.webp?v=1790040017&width=1024"
      }
    ]
  },
  {
    "idx": 47,
    "name": "Costa",
    "slug": "costa-decor",
    "brand": "Maison NOOR",
    "sku": "NOR-048",
    "shortDesc": "Miroir LED architectural Costa façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural Costa façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 13000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Arche",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/costa-decor-square-01.webp?v=1779847043&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/costa-decor-square-02.webp?v=1779847042&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/costa-decor-square-03.webp?v=1779847042&width=2000"
    ],
    "materials": "arched-mirror, bathroom-mirror, diamond-clearvision, get-quote, home-living, industry-restaurant, led-mirror, vanity-mirror",
    "dimensions": "48\" x 36\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "Costa",
        "shortDesc": "COSTA is an illuminated mirror with two vertical rows of LED set in the face of the glass, so the light lands on both sides of you at once. Balanced b",
        "description": "COSTA is an illuminated mirror with two vertical rows of LED set in the face of the glass, so the light lands on both sides of you at once. Balanced brightness, clean form. Wave Motion control. Horizontal format. Diamond ClearVision, an extra-low-iron Belgian glass, on a polished edge. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "Costa",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز Costa مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز Costa مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 2,
    "rating": 4.9,
    "reviewCount": 40,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "48\" x 36\"",
        "finishHex": "#000000",
        "size": "48\" x 36\"",
        "sku": "COS-4836-D-L4KWM",
        "price": 13000,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/costa-decor-square-01.webp?v=1779847043&width=2000"
      }
    ]
  },
  {
    "idx": 48,
    "name": "ACUTO",
    "slug": "acuto",
    "brand": "Maison NOOR",
    "sku": "NOR-049",
    "shortDesc": "Miroir LED architectural ACUTO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural ACUTO façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 6000,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Ovale / Capsule",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/WEB_radiance_acuto-cipollino_portrait_v1.png?v=1788633598&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/acuto6.png?v=1788633597&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/acuto3.png?v=1788633597&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/acuto-trullo-vault-4x5.png?v=1788633598&width=1024"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, oval-mirror, vanity-mirror",
    "dimensions": "24\" × 30\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "ACUTO",
        "shortDesc": "ACUTO is an oval with a gentle curve and a backlight that lifts the glass off the wall. Choose a soft bevel or a clean flat edge. A quiet form. The 24",
        "description": "ACUTO is an oval with a gentle curve and a backlight that lifts the glass off the wall. Choose a soft bevel or a clean flat edge. A quiet form. The 24 x 30 in 4000K, hardwired to a wall switch, is in stock; other sizes, lighting and controls are made to order through Concept Studio. Diamond ClearVision, an extra-low-iron Belgian glass. Other sizes are quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "ACUTO",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز ACUTO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز ACUTO مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 41,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "24\" × 30\" / 4000K",
        "finishHex": "#000000",
        "size": "24\" × 30\"",
        "sku": "MAC-2430-D-L4K",
        "price": 6000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/WEB_radiance_acuto-cipollino_portrait_v1.png?v=1788633598&width=1024"
      }
    ]
  },
  {
    "idx": 49,
    "name": "CORE",
    "slug": "core",
    "brand": "Maison NOOR",
    "sku": "NOR-050",
    "shortDesc": "Miroir LED architectural CORE façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural CORE façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 29000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Organique",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/core-square-01.webp?v=1779847040&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/core-square-02.webp?v=1779847040&width=941",
      "https://www.clariscompany.com/cdn/shop/files/core-square-03.webp?v=1779847040&width=941",
      "https://www.clariscompany.com/cdn/shop/files/core-square-04.webp?v=1779847040&width=1086"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, home-living, rectangle-mirror, vanity-mirror",
    "dimensions": "29\" x 59\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "CORE",
        "shortDesc": "CORE is cut like a gem: an angular plane of glass with bevelled faces that catch light from every side. The reflective centre sits within a larger lay",
        "description": "CORE is cut like a gem: an angular plane of glass with bevelled faces that catch light from every side. The reflective centre sits within a larger layer of tinted glass, so the perimeter looks almost like cut stone. Bronze, Diamond, or Graphite. Designed by Serhii Gotvyansky. Unlit. Belgian glass, vertical or horizontal. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "CORE",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز CORE مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز CORE مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 42,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "29\" x 59\" / Bronze",
        "finishHex": "#000000",
        "size": "29\" x 59\"",
        "sku": "COR-2959-B",
        "price": 29000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/core-square-01.webp?v=1779847040&width=2000"
      },
      {
        "name": "29\" x 59\" / Diamond",
        "finishHex": "#C8961E",
        "size": "29\" x 59\" / Diamond",
        "sku": "COR-2959-D",
        "price": 29000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/core-square-02.webp?v=1779847040&width=941"
      },
      {
        "name": "29\" x 59\" / Graphite",
        "finishHex": "#F7F7F7",
        "size": "29\" x 59\" / Graphite",
        "sku": "COR-2959-G",
        "price": 29000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/core-square-03.webp?v=1779847040&width=941"
      }
    ]
  },
  {
    "idx": 50,
    "name": "BUTTERFLY",
    "slug": "butterfly",
    "brand": "Maison NOOR",
    "sku": "NOR-051",
    "shortDesc": "[FROM] Miroir LED architectural BUTTERFLY façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résista",
    "description": "Miroir LED architectural BUTTERFLY façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 11000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Organique",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/butterfly-square-01.webp?v=1779847038&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/butterfly-square-02.webp?v=1779847038&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/butterfly-square-03.webp?v=1788633633&width=2400"
    ],
    "materials": "asymmetric-mirror, bathroom-mirror, diamond-clearvision, led-mirror, vanity-mirror",
    "dimensions": "26\" x 43.5\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "BUTTERFLY",
        "shortDesc": "[FROM] BUTTERFLY is a single asymmetric mirror drawn from a wing, sold as Left or Right. Backlit, so the irregular edge floats on a soft field of light. Hang",
        "description": "BUTTERFLY is a single asymmetric mirror drawn from a wing, sold as Left or Right. Backlit, so the irregular edge floats on a soft field of light. Hang two and the wings open outward as a pair. Hang one and the asymmetry stands on its own. Cut from Diamond ClearVision, an extra-low-iron Belgian glass, so the reflection carries no green cast. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "BUTTERFLY",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز BUTTERFLY مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل ",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز BUTTERFLY مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 18,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "26\" x 43.5\" / Single Mirror - Left / 5000K",
        "finishHex": "#000000",
        "size": "26\" x 43.5\"",
        "sku": "BUT-260435-D-L-L5K",
        "price": 11000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/butterfly-square-01.webp?v=1779847038&width=2000"
      },
      {
        "name": "26\" x 43.5\" / Single Mirror - Left / 4000K",
        "finishHex": "#C8961E",
        "size": "26\" x 43.5\" / Single Mirror - Left / 4000K",
        "sku": "BUT-260435-D-L-L4K",
        "price": 11000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/butterfly-square-02.webp?v=1779847038&width=2000"
      },
      {
        "name": "26\" x 43.5\" / Single Mirror - Left / 3000K",
        "finishHex": "#F7F7F7",
        "size": "26\" x 43.5\" / Single Mirror - Left / 3000K",
        "sku": "BUT-260435-D-L-L3K",
        "price": 11400,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/butterfly-square-03.webp?v=1788633633&width=2400"
      }
    ]
  },
  {
    "idx": 51,
    "name": "BOCA Steel",
    "slug": "boca-steel",
    "brand": "Maison NOOR",
    "sku": "NOR-052",
    "shortDesc": "Miroir LED architectural BOCA Steel façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résist",
    "description": "Miroir LED architectural BOCA Steel façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Sur Mesure",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/LIVOSTEEL.jpg?v=1788633634&width=2000"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, vanity-mirror",
    "dimensions": "5",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "BOCA Steel",
        "shortDesc": "BOCA STEEL puts the BOCA proportion inside a black matte stainless steel frame, with a bright front-lit band inside the frame line. Industrial edge, c",
        "description": "BOCA STEEL puts the BOCA proportion inside a black matte stainless steel frame, with a bright front-lit band inside the frame line. Industrial edge, clean geometry, direct even light across the face. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "BOCA Steel",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز BOCA Steel مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز BOCA Steel مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 19,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "5",
        "sku": "CLR-BOCA-S",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/LIVOSTEEL.jpg?v=1788633634&width=2000"
      }
    ]
  },
  {
    "idx": 52,
    "name": "BOCA",
    "slug": "boca",
    "brand": "Maison NOOR",
    "sku": "NOR-053",
    "shortDesc": "[FROM] Miroir LED architectural BOCA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural BOCA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 22000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rectangulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/boca-square-01.webp?v=1779847037&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/BOCA_bathroom_portrait_2.jpg?v=1788633597&width=1086",
      "https://www.clariscompany.com/cdn/shop/files/boca-neromarquina-2k-1x1.png?v=1788633639&width=2160",
      "https://www.clariscompany.com/cdn/shop/files/WEB_radiance_boca-antique-mirror-grid_bathroom_portrait_v1.png?v=1788633636&width=1024"
    ],
    "materials": "anti-fog, bathroom-mirror, diamond-clearvision, industry-hotel, led-mirror, rectangle-mirror, vanity-mirror, wave-motion-sensor",
    "dimensions": "78\" x 36\" | 72\" x 36\" / Tri-Temp",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "BOCA",
        "shortDesc": "[FROM] BOCA is a front-lit mirror with a clean illuminated outline. Sharp lines, balanced proportions, and a featured front light that traces the frame in a ",
        "description": "BOCA is a front-lit mirror with a clean illuminated outline. Sharp lines, balanced proportions, and a featured front light that traces the frame in a soft, even glow. Diamond ClearVision, an extra-low-iron Belgian glass, ultra-clear with no green cast, so colour and finish return as designed. Wave Motion control and anti-fog as standard. Built to the size your project calls for. Crafted in Europe. Five-year warranty. From the Design Journal: Why front-lit light is task light",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "BOCA",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز BOCA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز BOCA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 20,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "78\" x 36\"",
        "finishHex": "#000000",
        "size": "78\" x 36\"",
        "sku": "BOC-7836-D-L4KWMAF",
        "price": 24000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/boca-square-01.webp?v=1779847037&width=2000"
      },
      {
        "name": "72\" x 36\" / Tri-Temp",
        "finishHex": "#C8961E",
        "size": "72\" x 36\" / Tri-Temp",
        "sku": "BOC-7236-D-L3TWMAF",
        "price": 22000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/BOCA_bathroom_portrait_2.jpg?v=1788633597&width=1086"
      }
    ]
  },
  {
    "idx": 53,
    "name": "BARDI",
    "slug": "bardi",
    "brand": "Maison NOOR",
    "sku": "NOR-054",
    "shortDesc": "Miroir LED architectural BARDI façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural BARDI façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/BARDI.png?v=1788633598&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/bardi5.png?v=1788633598&width=1024",
      "https://www.clariscompany.com/cdn/shop/files/bardi3.jpg?v=1788633596&width=516",
      "https://www.clariscompany.com/cdn/shop/files/bardi-calacatta-oro-hero-16x9.png?v=1788633600&width=2400"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, vanity-mirror",
    "dimensions": "10",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "BARDI",
        "shortDesc": "BARDI carries a wide frosted frame that glows from within, throwing clear, uniform light across the face. Rounded corners and a slim profile. Front-li",
        "description": "BARDI carries a wide frosted frame that glows from within, throwing clear, uniform light across the face. Rounded corners and a slim profile. Front-lit, so it works as task light as well as atmosphere. Made to order through Concept Studio: dimensions, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "BARDI",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز BARDI مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز BARDI مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 21,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "10",
        "sku": "CLR-BARDI",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/BARDI.png?v=1788633598&width=1024"
      }
    ]
  },
  {
    "idx": 54,
    "name": "ARIS",
    "slug": "aris",
    "brand": "Maison NOOR",
    "sku": "NOR-055",
    "shortDesc": "Miroir LED architectural ARIS façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à",
    "description": "Miroir LED architectural ARIS façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 0,
    "compareAtPrice": null,
    "categorySlug": "studio-line",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/ARIS.jpg?v=1788633597&width=2000"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, get-quote, led-mirror, round-mirror, vanity-mirror",
    "dimensions": "6",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "ARIS",
        "shortDesc": "ARIS is a clean circle with an inner ring of light. The LED sits within the mirror surface, front-lit, so the ring lights the face without throwing a ",
        "description": "ARIS is a clean circle with an inner ring of light. The LED sits within the mirror surface, front-lit, so the ring lights the face without throwing a halo on the wall. Quiet, exact, round. Made to order through Concept Studio: diameter, lighting, and controls set with the order. Diamond ClearVision, an extra-low-iron Belgian glass. Quoted on request. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "ARIS",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز ARIS مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز ARIS مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 0,
    "rating": 4.9,
    "reviewCount": 22,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "Default Title",
        "finishHex": "#000000",
        "size": "6",
        "sku": "CLR-ARIS",
        "price": null,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/ARIS.jpg?v=1788633597&width=2000"
      }
    ]
  },
  {
    "idx": 55,
    "name": "ALHENA",
    "slug": "alhena",
    "brand": "Maison NOOR",
    "sku": "NOR-056",
    "shortDesc": "[FROM] Miroir LED architectural ALHENA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante",
    "description": "Miroir LED architectural ALHENA façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 17000,
    "compareAtPrice": null,
    "categorySlug": "gemini-collection",
    "subcategory": "Rond / Circulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/alhena-square-01.webp?v=1779884624&width=1856",
      "https://www.clariscompany.com/cdn/shop/files/alhena-square-02.webp?v=1779884624&width=1856",
      "https://www.clariscompany.com/cdn/shop/files/alhena-square-03.webp?v=1779884624&width=1856",
      "https://www.clariscompany.com/cdn/shop/files/alhena-square-04.webp?v=1779884626&width=1856"
    ],
    "materials": "bathroom-mirror, diamond-clearvision, home-living, led-mirror, vanity-mirror",
    "dimensions": "48\" × 30\" | 60\" × 30\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "ALHENA",
        "shortDesc": "[FROM] Named after one of the brightest stars in the Gemini constellation, ALHENA distills the collection to its purest idea. A single rounded form. One oval",
        "description": "Named after one of the brightest stars in the Gemini constellation, ALHENA distills the collection to its purest idea. A single rounded form. One oval aperture. The decorative glass and the mirror working as one precise, singular element. Bronze Frosted Belgian glass over a Diamond ClearVision mirror. Backlit at 3000K, or unlit. Mounted vertical or horizontal. By Benoît Gérard for the Gemini Collection. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "ALHENA",
        "shortDesc": "[FROM] مرآة معمارية مضاءة بتقنية LED طراز ALHENA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجم",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز ALHENA مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 2,
    "rating": 4.9,
    "reviewCount": 23,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "48\" × 30\" / Bronze Frosted / NO LED",
        "finishHex": "#000000",
        "size": "48\" × 30\"",
        "sku": "ALH-4830-M4426-BF",
        "price": 17000,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/alhena-square-01.webp?v=1779884624&width=1856"
      },
      {
        "name": "48\" × 30\" / Bronze Frosted / 3000K",
        "finishHex": "#C8961E",
        "size": "60\" × 30\"",
        "sku": "ALH-4830-M4426-BF-L3K",
        "price": 19500,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/alhena-square-02.webp?v=1779884624&width=1856"
      },
      {
        "name": "60\" × 30\" / Bronze Frosted / NO LED",
        "finishHex": "#F7F7F7",
        "size": "60\" × 30\" / Bronze Frosted / NO LED",
        "sku": "ALH-6030-M5626-BF",
        "price": 21000,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/alhena-square-03.webp?v=1779884624&width=1856"
      }
    ]
  },
  {
    "idx": 56,
    "name": "ACARI DECOR",
    "slug": "acari-decor",
    "brand": "Maison NOOR",
    "sku": "NOR-057",
    "shortDesc": "Miroir LED architectural ACARI DECOR façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résis",
    "description": "Miroir LED architectural ACARI DECOR façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 18500,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rectangulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/acari-decor-home-living-walnut-slat-wall-square.webp?v=1779842758&width=2000",
      "https://www.clariscompany.com/cdn/shop/files/ACARIDECOR.jpg?v=1788633596&width=2000"
    ],
    "materials": "diamond-clearvision, get-quote, home-living, industry-fitting-room, industry-retail, led-mirror, rectangle-mirror, wardrobe-mirrors",
    "dimensions": "30\" x 72\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "ACARI DECOR",
        "shortDesc": "ACARI DECOR runs the ACARI rectangle to full length. Front-lit, so the light lands on you rather than on the wall. Frameless, hardwired, vertical. Dia",
        "description": "ACARI DECOR runs the ACARI rectangle to full length. Front-lit, so the light lands on you rather than on the wall. Frameless, hardwired, vertical. Diamond ClearVision, an extra-low-iron Belgian glass, so colour returns as designed at the outfit check. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "ACARI DECOR",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز ACARI DECOR مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز ACARI DECOR مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 2,
    "rating": 4.9,
    "reviewCount": 24,
    "isFeatured": false,
    "isBestSeller": false,
    "isNew": false,
    "variants": [
      {
        "name": "30\" x 72\"",
        "finishHex": "#000000",
        "size": "30\" x 72\"",
        "sku": "ACD-3072-D-L4K",
        "price": 18500,
        "stock": 2,
        "image": "https://www.clariscompany.com/cdn/shop/files/acari-decor-home-living-walnut-slat-wall-square.webp?v=1779842758&width=2000"
      }
    ]
  },
  {
    "idx": 57,
    "name": "ACARI",
    "slug": "acari",
    "brand": "Maison NOOR",
    "sku": "NOR-058",
    "shortDesc": "Miroir LED architectural ACARI façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante ",
    "description": "Miroir LED architectural ACARI façonné sur verre belge extra-clair Diamond ClearVision, éclairage haute fidélité 80 000 heures et finition résistante à l'humidité. Livraison Gants Blancs partout au Maroc.",
    "price": 16000,
    "compareAtPrice": null,
    "categorySlug": "radiance-collection",
    "subcategory": "Rectangulaire",
    "images": [
      "https://www.clariscompany.com/cdn/shop/files/acari-square-01.webp?v=1779847035&width=1340",
      "https://www.clariscompany.com/cdn/shop/files/acari-square-03.webp?v=1788633596&width=2400",
      "https://www.clariscompany.com/cdn/shop/files/WEB_radiance_acari-hotel-suite-60x36_v2-noframe.png?v=1788633600&width=1792",
      "https://www.clariscompany.com/cdn/shop/files/acari-portrait-02.webp?v=1779845456&width=1086"
    ],
    "materials": "anti-fog, bathroom-mirror, diamond-clearvision, led-mirror, rectangle-mirror, vanity-mirror, wave-motion-sensor",
    "dimensions": "60\" x 36\"",
    "shippingInfo": "Livraison Gants Blancs partout au Maroc (Casablanca, Marrakech, Rabat, Tanger)",
    "warranty": "Garantie Architecturale 5 Ans · LED 80 000 heures",
    "translations": {
      "en": {
        "name": "ACARI",
        "shortDesc": "ACARI is a wide frameless rectangle with crisp front lighting. The LED band sits on the glass, inset from the edge, and lights the face rather than th",
        "description": "ACARI is a wide frameless rectangle with crisp front lighting. The LED band sits on the glass, inset from the edge, and lights the face rather than the wall. Wave Motion control and anti-fog handle the daily routine so the geometry stays clean. Designed for precision. Simple, sharp, and functional. Diamond ClearVision, an extra-low-iron Belgian glass, for colour that returns as designed. Dimmable. Built to the size your project calls for. Crafted in Europe. Five-year warranty.",
        "shippingInfo": "White-Glove Delivery across Morocco (Casablanca, Marrakech, Rabat, Tangier)",
        "warranty": "5-Year Architectural Warranty · 80,000-hour LEDs"
      },
      "ar": {
        "name": "ACARI",
        "shortDesc": "مرآة معمارية مضاءة بتقنية LED طراز ACARI مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجمي",
        "description": "مرآة معمارية مضاءة بتقنية LED طراز ACARI مصنوعة من الزجاج البلجيكي فائق النقاء Diamond ClearVision بإضاءة تدوم 80,000 ساعة وضمان 5 سنوات مع توصيل لجميع مدن المغرب.",
        "shippingInfo": "توصيل آمن بالقفازات البيضاء لجميع مدن المغرب",
        "warranty": "ضمان معماري لمدة 5 سنوات · إضاءة 80,000 ساعة"
      }
    },
    "stock": 12,
    "rating": 4.9,
    "reviewCount": 25,
    "isFeatured": false,
    "isBestSeller": true,
    "isNew": false,
    "variants": [
      {
        "name": "60\" x 36\" / 5000K",
        "finishHex": "#000000",
        "size": "60\" x 36\"",
        "sku": "ACA-6036-D-L5KWMAF",
        "price": 16000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/acari-square-01.webp?v=1779847035&width=1340"
      },
      {
        "name": "60\" x 36\" / 4000K",
        "finishHex": "#C8961E",
        "size": "60\" x 36\" / 4000K",
        "sku": "ACA-6036-D-L4KWMAF",
        "price": 16000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/acari-square-03.webp?v=1788633596&width=2400"
      },
      {
        "name": "60\" x 36\" / 3000K",
        "finishHex": "#F7F7F7",
        "size": "60\" x 36\" / 3000K",
        "sku": "ACA-6036-D-L3KWMAF",
        "price": 16000,
        "stock": 12,
        "image": "https://www.clariscompany.com/cdn/shop/files/WEB_radiance_acari-hotel-suite-60x36_v2-noframe.png?v=1788633600&width=1792"
      }
    ]
  }
];

async function main() {
  console.log("Initialisation NOOR Maroc (58 Miroirs LED · MAD · FR/AR/EN)...");

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      storeName: "NOOR",
      ownerName: "Ayman",
      tagline: "Miroirs LED rétroéclairés et frontaux sur verre belge extra-clair au Maroc.",
      logoText: "NOOR",
      logoImage: "",
      defaultLanguage: "fr",
      contactEmail: "contact@noor.ma",
      contactPhone: "+212 6 61 48 92 10",
      storeAddress: "Boulevard d'Anfa, Triangle d'Or · Casablanca, Maroc",
      supportHours: "Lun–Sam 9h30 – 19h30 · Dimanche sur rendez-vous",
      announcementEnabled: false,
      announcementText: "",
      announcementLink: "/shop",
      heroEyebrow: "MIROIRS LED ARCHITECTURAUX · MAROC",
      heroHeadline: "Miroirs LED",
      heroSubheadline:
        "Miroirs rétroéclairés et frontaux sur verre belge extra-clair — livrés partout au Maroc.",
      heroCtaText: "Boutique",
      heroCtaLink: "/shop",
      heroSecondaryCtaText: "Contact",
      heroSecondaryCtaLink: "/contact",
      heroImage:
        "https://www.clariscompany.com/cdn/shop/files/claris-evolution-bathroom-hero.webp?v=1779979454&width=2400",
      currencyCode: "MAD",
      currencySymbol: "MAD",
      whatsappNumber: "212661489210",
      whatsappGreeting:
        "Bonjour Ayman & l'équipe NOOR Maroc ! Je souhaite confirmer ma sélection de miroirs :",
      whatsappFooterNote:
        "Merci de me confirmer la disponibilité et le délai de livraison au Maroc.",
      checkoutMode: "whatsapp",
      freeShippingThreshold: 10000,
      instagramUrl: "https://instagram.com",
      pinterestUrl: "https://pinterest.com",
      facebookUrl: "https://facebook.com",
      tiktokUrl: "https://tiktok.com",
      themePreset: "zellige-gallery-2026",
      themeColorsJson: JSON.stringify(DEFAULT_THEME_COLORS),
      sectionsJson: JSON.stringify(DEFAULT_HOMEPAGE_SECTIONS),
      contentJson: JSON.stringify(DEFAULT_SITE_CONTENT),
      adminEmail: "ayman@noor.ma",
      adminPasswordHash: hashPassword("epic2026"),
    },
  });

  const categoryData = [
    {
      name: "Collection Terra",
      slug: "terra-collection",
      description:
        "Silhouettes organiques asymétriques inspirées de la pierre naturelle sur verre belge extra-clair.",
      image:
        "https://www.clariscompany.com/cdn/shop/collections/WEB_radiance_stone-grigio-carnico_hero_v1.png?v=1785964408&width=800",
      heroImage:
        "https://www.clariscompany.com/cdn/shop/files/claris-evolution-bathroom-hero.webp?v=1779979454&width=2400",
      subcategories: ["Organique", "Rond / Circulaire", "Sur Mesure"],
      translations: {
        en: {
          name: "Terra Collection",
          description: "Organic asymmetric river-stone silhouettes crafted on extra-low-iron Belgian glass.",
          subcategories: ["Free-form", "Round", "Custom"],
        },
        ar: {
          name: "مجموعة تيرا",
          description: "تصاميم عضوية غير متماثلة مستوحاة من الأحجار الطبيعية على زجاج بلجيكي نقي.",
          subcategories: ["عضوي", "دائري", "حسب الطلب"],
        },
      },
      sortOrder: 1,
    },
    {
      name: "Collection Radiance",
      slug: "radiance-collection",
      description:
        "Miroirs architecturaux rétroéclairés 80 000 h avec capteurs sans contact et système antibuée.",
      image:
        "https://www.clariscompany.com/cdn/shop/collections/4_c69687ec-c7d0-48ed-ae3d-2c9d3284e75e.webp?v=1780071916&width=800",
      heroImage:
        "https://www.clariscompany.com/cdn/shop/files/claris-evolution-bathroom-hero.webp?v=1779979454&width=2400",
      subcategories: ["Arche", "Rond / Circulaire", "Rectangulaire"],
      translations: {
        en: {
          name: "Radiance Collection",
          description: "Architectural backlit mirrors with 80,000-hour illumination and Wave Motion control.",
          subcategories: ["Arched", "Round", "Rectangular"],
        },
        ar: {
          name: "مجموعة راديانس",
          description: "مرايا معمارية بإضاءة خلفية تدوم 80,000 ساعة مع مستشعرات ذكية ومانع ضباب.",
          subcategories: ["مقوس", "دائري", "مستطيل"],
        },
      },
      sortOrder: 2,
    },
    {
      name: "Collection Élégance",
      slug: "elegance-collection",
      description:
        "Créations encadrées et gravées pour suites parentales, riads de prestige et hôtels-boutiques.",
      image:
        "https://www.clariscompany.com/cdn/shop/collections/7.webp?v=1785352231&width=800",
      heroImage:
        "https://www.clariscompany.com/cdn/shop/files/claris-evolution-bathroom-hero.webp?v=1779979454&width=2400",
      subcategories: ["Ovale / Capsule", "Rectangulaire", "Arche"],
      translations: {
        en: {
          name: "Elegance Collection",
          description: "Refined framed and etched mirrors for master suites, riads, and boutique hotels.",
          subcategories: ["Oval", "Rectangular", "Arched"],
        },
        ar: {
          name: "مجموعة إليغانس",
          description: "مرايا مؤطرة ومنقوشة بدقة للأجنحة الرئيسية، الرياض والفنادق الفاخرة.",
          subcategories: ["بيضاوي", "مستطيل", "مقوس"],
        },
      },
      sortOrder: 3,
    },
    {
      name: "Collection Gemini",
      slug: "gemini-collection",
      description:
        "Double registre lumineux associant halo mural chaleureux et éclairage frontal haute précision.",
      image:
        "https://www.clariscompany.com/cdn/shop/files/jumeau-square-01.webp?v=1779884631&width=1340",
      heroImage:
        "https://www.clariscompany.com/cdn/shop/files/claris-evolution-bathroom-hero.webp?v=1779979454&width=2400",
      subcategories: ["Ovale / Capsule", "Rond / Circulaire"],
      translations: {
        en: {
          name: "Gemini Collection",
          description: "Dual-register lighting pairing ambient wall halo with crisp task illumination.",
          subcategories: ["Oval", "Round"],
        },
        ar: {
          name: "مجموعة جيميني",
          description: "إضاءة مزدوجة تجمع بين الهالة الجدارية الدافئة والإضاءة الأمامية الدقيقة.",
          subcategories: ["بيضاوي", "دائري"],
        },
      },
      sortOrder: 4,
    },
    {
      name: "Collection Art",
      slug: "art-collection",
      description:
        "Miroirs pleine hauteur pour dressings sur mesure, halls d'entrée et espaces de réception.",
      image:
        "https://www.clariscompany.com/cdn/shop/files/pulse-decor-square-02.webp?v=1779847171&width=1933",
      heroImage:
        "https://www.clariscompany.com/cdn/shop/files/claris-evolution-bathroom-hero.webp?v=1779979454&width=2400",
      subcategories: ["Arche", "Sur Mesure", "Rectangulaire"],
      translations: {
        en: {
          name: "Art Collection",
          description: "Full-length wardrobe and statement mirrors with backlit architectural detailing.",
          subcategories: ["Arched", "Custom", "Rectangular"],
        },
        ar: {
          name: "مجموعة آرت",
          description: "مرايا كاملة الطول لغرف الملابس الفاخرة والمداخل وصالات الاستقبال.",
          subcategories: ["مقوس", "حسب الطلب", "مستطيل"],
        },
      },
      sortOrder: 5,
    },
    {
      name: "Ligne Studio",
      slug: "studio-line",
      description:
        "Spécifications architecturales pour projets résidentiels et hôteliers d'envergure au Maroc.",
      image:
        "https://www.clariscompany.com/cdn/shop/files/evolution-square-01.webp?v=1779847116&width=1340",
      heroImage:
        "https://www.clariscompany.com/cdn/shop/files/claris-evolution-bathroom-hero.webp?v=1779979454&width=2400",
      subcategories: ["Rectangulaire", "Rond / Circulaire"],
      translations: {
        en: {
          name: "Studio Line",
          description: "Commercial and multi-unit hospitality specifications engineered for longevity.",
          subcategories: ["Rectangular", "Round"],
        },
        ar: {
          name: "خط استوديو",
          description: "مواصفات معمارية مخصصة للمشاريع السكنية والفندقية الكبرى في المغرب.",
          subcategories: ["مستطيل", "دائري"],
        },
      },
      sortOrder: 6,
    },
  ];

  const categoryMap: Record<string, string> = {};
  for (const cat of categoryData) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        image: cat.image,
        heroImage: cat.heroImage,
        subcategoriesJson: JSON.stringify(cat.subcategories),
        translationsJson: JSON.stringify(cat.translations),
        sortOrder: cat.sortOrder,
      },
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        image: cat.image,
        heroImage: cat.heroImage,
        subcategoriesJson: JSON.stringify(cat.subcategories),
        translationsJson: JSON.stringify(cat.translations),
        sortOrder: cat.sortOrder,
      },
    });
    categoryMap[cat.slug] = record.id;
  }

  for (const item of NOOR_PRODUCTS) {
    const categoryId = categoryMap[item.categorySlug] || categoryMap["radiance-collection"];
    await prisma.product.create({
      data: {
        name: item.name,
        slug: item.slug,
        brand: item.brand,
        sku: item.sku,
        shortDesc: item.shortDesc,
        description: item.description,
        price: item.price,
        compareAtPrice: item.compareAtPrice,
        categoryId,
        subcategory: item.subcategory,
        images: JSON.stringify(item.images),
        materials: item.materials,
        dimensions: item.dimensions,
        shippingInfo: item.shippingInfo,
        warranty: item.warranty,
        translationsJson: JSON.stringify(item.translations),
        stock: item.stock,
        rating: item.rating,
        reviewCount: item.reviewCount,
        isFeatured: item.isFeatured,
        isBestSeller: item.isBestSeller,
        isNew: item.isNew,
        isActive: true,
        createdAt: new Date(Date.UTC(2026, 0, 1, 0, 0, item.idx)),
        variants: { create: item.variants },
      },
    });
  }

  console.log("Initialisation NOOR Maroc terminée (58 produits en MAD) !");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
