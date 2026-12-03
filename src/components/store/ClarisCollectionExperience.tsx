"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronUp, Check, RotateCcw, X } from "lucide-react";
import { CategoryDTO, ProductDTO } from "@/lib/types";
import { useStore } from "@/context/StoreContext";
import { pickLocalized } from "@/lib/i18n";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ProductCard } from "./ProductCard";

interface ClarisCollectionExperienceProps {
  categories: CategoryDTO[];
  products: ProductDTO[];
  initialCategorySlug?: string;
  initialQuery?: string;
  initialSaleOnly?: boolean;
  initialPage?: number;
  isLandingPage?: boolean;
}

const ITEMS_PER_PAGE = 24;

function ZelligeWhiteBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 opacity-[0.16] text-[#C89D54]"
      aria-hidden="true"
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="zellige-lattice" width="96" height="96" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="currentColor" strokeWidth="0.75">
              <polygon points="48,8 59,37 88,48 59,59 48,88 37,59 8,48 37,37" />
              <rect x="24" y="24" width="48" height="48" transform="rotate(45 48 48)" />
              <rect x="24" y="24" width="48" height="48" />
              <circle cx="48" cy="48" r="6" />
              <path d="M0,0 L24,24 M96,0 L72,24 M0,96 L24,72 M96,96 L72,72" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#zellige-lattice)" />
      </svg>
    </div>
  );
}

type SortValue =
  | "manual"
  | "most-relevant"
  | "best-selling"
  | "title-ascending"
  | "title-descending"
  | "price-ascending"
  | "price-descending"
  | "created-ascending"
  | "created-descending";

const FALLBACK_COLLECTION_TILES = [
  {
    slug: "terra-collection",
    tagline: "Terra",
    name: "Terra Collection",
    count: 5,
    image:
      "https://www.clariscompany.com/cdn/shop/collections/WEB_radiance_stone-grigio-carnico_hero_v1.png?v=1785964408&width=800",
  },
  {
    slug: "radiance-collection",
    tagline: "Radiance",
    name: "Radiance Collection",
    count: 10,
    image:
      "https://www.clariscompany.com/cdn/shop/collections/4_c69687ec-c7d0-48ed-ae3d-2c9d3284e75e.webp?v=1780071916&width=800",
  },
  {
    slug: "elegance-collection",
    tagline: "Elegance",
    name: "Elegance Collection",
    count: 6,
    image:
      "https://www.clariscompany.com/cdn/shop/collections/7.webp?v=1785352231&width=800",
  },
];

export function ClarisCollectionExperience({
  categories,
  products,
  initialCategorySlug = "all",
  initialQuery = "",
  initialPage,
  isLandingPage = true,
}: ClarisCollectionExperienceProps) {
  const { settings, locale, showToast } = useStore();
  const gridTopRef = useRef<HTMLDivElement>(null);
  const sortWrapRef = useRef<HTMLDivElement>(null);

  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>(initialCategorySlug);
  // Default to page 2 on landing when showing all 58 mirrors so PULSE DECOR, PULSE, PEBBLE, ORSO lead
  const [page, setPage] = useState<number>(
    initialPage ?? (isLandingPage && initialCategorySlug === "all" ? 2 : 1)
  );
  const [animKey, setAnimKey] = useState<number>(0);

  const [sortOpen, setSortOpen] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortValue>("most-relevant");

  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [selectedShapes, setSelectedShapes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    color: true,
    shape: true,
    more: true,
  });

  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({ 0: true });

  // Exact Claris .claris-qp Quotation / Trade Modal
  const [quoteModalOpen, setQuoteModalOpen] = useState<boolean>(false);
  const [quoteSelection, setQuoteSelection] = useState<string>("Demande de devis");
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    city: "",
    province: "",
    country: "Maroc",
    message: "",
  });
  const [quoteSubmitting, setQuoteSubmitting] = useState<boolean>(false);

  const brand = settings.storeName || "NOOR";

  useEffect(() => {
    setSelectedCategorySlug(initialCategorySlug);
  }, [initialCategorySlug]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const p = parseInt(params.get("page") || "", 10);
    if (!Number.isNaN(p) && p >= 1) setPage(p);
    if (params.get("stock") === "ready") {
      setInStockOnly(true);
      setPage(1);
    }
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (sortWrapRef.current && !sortWrapRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSortOpen(false);
        setQuoteModalOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const getCatName = (c: CategoryDTO) =>
    pickLocalized(locale, c.name, {
      en: c.translations?.en?.name,
      ar: c.translations?.ar?.name,
    });

  const getCatDesc = (c: CategoryDTO) =>
    pickLocalized(locale, c.description, {
      en: c.translations?.en?.description,
      ar: c.translations?.ar?.description,
    });

  // Full Trilingual (FR / AR / EN) Moroccan Copy for NOOR
  const t = useMemo(() => {
    if (locale === "ar") {
      return {
        heroEyebrow: "مرايا LED معمارية · المغرب",
        heroTitle: "مرايا نور LED",
        heroSub: "مرايا بإضاءة خلفية وأمامية على زجاج بلجيكي فائق النقاء — توصيل لجميع مدن المغرب.",
        catEyebrow: "تصفح حسب الفئة",
        catTitle: `مجموعات وفئات ${brand}`,
        catSub:
          "اختر أي مجموعة أدناه لاستعراض المرايا وتصفيتها حسب الشكل واللون والمقاس. توصيل آمن بالقفازات البيضاء إلى الدار البيضاء، مراكش، الرباط وطنجة.",
        allCatName: "جميع المرايا",
        allCatSub: "التشكيلة الكاملة",
        piecesWord: "قطعة",
        showFilters: "إظهار الفلاتر",
        hideFilters: "إخفاء الفلاتر",
        productsWord: "منتج",
        sortBy: "ترتيب حسب:",
        sortOptions: [
          { value: "manual" as SortValue, label: "مميز" },
          { value: "most-relevant" as SortValue, label: "الأكثر صلة" },
          { value: "best-selling" as SortValue, label: "الأكثر مبيعاً" },
          { value: "title-ascending" as SortValue, label: "أبجدياً، أ - ي" },
          { value: "title-descending" as SortValue, label: "أبجدياً، ي - أ" },
          { value: "price-ascending" as SortValue, label: "السعر: من الأقل للأعلى" },
          { value: "price-descending" as SortValue, label: "السعر: من الأعلى للأقل" },
          { value: "created-ascending" as SortValue, label: "الأقدم أولاً" },
          { value: "created-descending" as SortValue, label: "الأحدث أولاً" },
        ],
        inStockOnly: "المتوفر فقط",
        colorTitle: "اللون",
        matchAll: "تطابق الكل",
        shapeTitle: "الشكل",
        moreFilters: "فلاتر إضافية",
        clearAll: "مسح الفلاتر",
        viewResults: "عرض النتائج",
        prev: "السابق",
        next: "التالي",
        tradeEyebrow: "للمعماريين والمشاريع في المغرب",
        tradeTitle: "حدد مرآة LED التي يحتاجها مشروعك.",
        tradeBody:
          "معتمدة في الفلل السكنية، الفنادق الفاخرة، المنتجعات والمشاريع العقارية في الدار البيضاء، مراكش، الرباط وطنجة. اطلب مواعيد التسليم، العينات وعرض سعر مخصص بالدرهم المغربي.",
        reqQuoteBtn: "اطلب عرض سعر ←",
        tradeBtn: "استفسار المهنيين",
        tradeSpecs: [
          {
            bold: "خيارات إضاءة خلفية وأمامية.",
            rest: "هالة ضوئية خلف الزجاج لإضاءة محيطية دافئة، وإضاءة أمامية مباشرة للاستخدام اليومي.",
          },
          {
            bold: "ثلاث درجات حرارة للإضاءة",
            rest: "(3000K, 4000K, 5000K) على معظم الموديلات، مع نظام Tri-Temp في القطع المختارة.",
          },
          {
            bold: "إضاءة LED تدوم 80,000 ساعة",
            rest: "مصممة لتحمل الاستخدام الفندقي والمنزلي المكثف لسنوات طويلة.",
          },
          {
            bold: "مستشعرات تحكم مدمجة.",
            rest: "تحكم بدون لمس Wave Motion أو لمس ناعم Soft-Touch مع مانع ضباب.",
          },
          {
            bold: "زجاج بلجيكي فائق النقاء.",
            rest: "زجاج Diamond ClearVision بضمان 5 سنوات وتوصيل آمن لجميع مدن المغرب.",
          },
        ],
        faqEyebrow: "أسئلة متكررة",
        faqBefore: "حول مرايا ",
        faqItalic: "LED",
        faqAfter: ` من ${brand}.`,
        faqs: [
          {
            q: "ما هي مرآة الحمام المضاءة بتقنية LED؟",
            a: "هي مرآة معمارية تندمج فيها الإضاءة داخل التصميم نفسه دون الحاجة لوحدات إضاءة خارجية. تمنح الإضاءة الخلفية هالة ضوئية هادئة على الجدار، بينما توفر الإضاءة الأمامية ضوءاً مباشراً ودقيقاً للوجه، وكلاهما مصنوع من زجاج بلجيكي فائق النقاء.",
          },
          {
            q: "كيف أطلب من متجر نور في المغرب؟",
            a: "يمكنك إضافة المرايا والمقاسات المفضلة إلى سلة التسوق، وعند تأكيد الطلب يتم إرسال تفاصيل سلتك مباشرة عبر واتساب إلى مستشارينا في الدار البيضاء لتأكيد التوفر وترتيب التوصيل والدفع بكل سهولة.",
          },
          {
            q: "ما هي درجات حرارة الإضاءة المتوفرة؟",
            a: "نوفر 3000K (إضاءة دافئة)، 4000K (إضاءة طبيعية) و5000K (إضاءة نهارية). وتتيح موديلات Tri-Temp التبديل بين الدرجات الثلاث بلمسة واحدة.",
          },
          {
            q: "ما هي أنظمة التحكم والمستشعرات المتاحة؟",
            a: "مستشعر الحركة عن بعد Wave Motion المثالي للفنادق والاستخدام بدون لمس، وزر اللمس الناعم Soft-Touch المدمج في الزجاج.",
          },
          {
            q: "هل تتوفر ميزة منع الضباب (Anti-fog)؟",
            a: "نعم، تأتي مدمجة بشكل قياسي في العديد من الموديلات وتتوفر كخيار مخصص لبقية القطع لضمان رؤية صافية دائماً بعد الاستحمام.",
          },
          {
            q: "كم يبلغ العمر الافتراضي لإضاءة LED؟",
            a: "80,000 ساعة من التشغيل المعتمد عبر كامل التشكيلة، مما يضمن جودة إضاءة ثابتة لسنوات طويلة في المنازل والفنادق.",
          },
          {
            q: "ما هي مدة التوصيل داخل المغرب وما هو الضمان؟",
            a: "نضمن جميع مرايا نور لمدة 5 سنوات شاملة، مع توصيل مؤمّن بالقفازات البيضاء إلى الدار البيضاء، الرباط، مراكش، طنجة، فاس وأكادير.",
          },
        ],
        tilesEyebrow: "تصفح حسب المجموعة",
        tilesTitle: "المجموعات",
        explore: "استكشف",
        modalClose: "إغلاق",
        modalTitle: "طلب عرض سعر أو معلومات",
        modalLede: "شاركنا تفاصيل مشروعك، المقاسات المطلوبة والمدينة، وسيتواصل معك فريق نور عبر واتساب بعرض سعر مفصل بالدرهم.",
        modalSelection: "اختيارك",
        modalName: "الاسم الكامل",
        modalCompany: "الشركة / المكتب",
        modalEmail: "البريد الإلكتروني",
        modalPhone: "الهاتف / واتساب",
        modalCity: "المدينة",
        modalProvince: "الحي / المنطقة",
        modalCountry: "البلد",
        modalMessage: "رسالتك وتفاصيل المقاس",
        modalSubmit: "إرسال الطلب",
      };
    }

    if (locale === "en") {
      return {
        heroEyebrow: "ARCHITECTURAL LED MIRRORS · MOROCCO",
        heroTitle: "LED Mirrors",
        heroSub: "Backlit and front-lit mirrors on Belgian glass — delivered across Morocco.",
        catEyebrow: "Browse by Category",
        catTitle: `${brand} Categories`,
        catSub:
          "Select any category below to filter the collection by aesthetic, silhouette, and finish. White-glove delivery across Casablanca, Marrakech, Rabat, and Tangier.",
        allCatName: "All Mirrors",
        allCatSub: "Full Collection",
        piecesWord: "pieces",
        showFilters: "Show filters",
        hideFilters: "Hide filters",
        productsWord: "products",
        sortBy: "Sort by:",
        sortOptions: [
          { value: "manual" as SortValue, label: "Featured" },
          { value: "most-relevant" as SortValue, label: "Most relevant" },
          { value: "best-selling" as SortValue, label: "Best selling" },
          { value: "title-ascending" as SortValue, label: "Alphabetically, A-Z" },
          { value: "title-descending" as SortValue, label: "Alphabetically, Z-A" },
          { value: "price-ascending" as SortValue, label: "Price, low to high" },
          { value: "price-descending" as SortValue, label: "Price, high to low" },
          { value: "created-ascending" as SortValue, label: "Date, old to new" },
          { value: "created-descending" as SortValue, label: "Date, new to old" },
        ],
        inStockOnly: "In stock only",
        colorTitle: "Color",
        matchAll: "Match all",
        shapeTitle: "Shape",
        moreFilters: "More filters",
        clearAll: "Clear all",
        viewResults: "View results",
        prev: "Previous",
        next: "Next",
        tradeEyebrow: "For the Trade · Morocco",
        tradeTitle: "Specify the LED mirror your project needs.",
        tradeBody:
          "Specified across private villas, master baths, riads, boutique hotels, and developments in Casablanca, Marrakech, Rabat, and Tangier. Request lead times, samples, and a project quotation in MAD.",
        reqQuoteBtn: "Request a quotation →",
        tradeBtn: "Trade enquiry",
        tradeSpecs: [
          {
            bold: "Backlit and front-lit options.",
            rest: "A halo behind the glass for ambient register, front task light for grooming-led use.",
          },
          {
            bold: "Three light temperatures",
            rest: "(3000K, 4000K, 5000K) on most variants. Tri-Temp on select pieces.",
          },
          {
            bold: "80,000-hour LEDs",
            rest: "across the range. Hotel-cycle longevity built in.",
          },
          {
            bold: "Integrated controls.",
            rest: "Wave Motion or Soft-Touch sensors. Standard hardwire install.",
          },
          {
            bold: "Extra-low-iron Belgian glass.",
            rest: "Diamond ClearVision substrate. Five-year warranty with white-glove delivery across Morocco.",
          },
        ],
        faqEyebrow: "Questions",
        faqBefore: "About ",
        faqItalic: "LED",
        faqAfter: " mirrors.",
        faqs: [
          {
            q: "What is an LED bathroom mirror?",
            a: "A bathroom mirror with light integrated into the piece, not added with a separate fixture. Backlit construction puts the LED behind the mirror, casting a halo on the wall. Front-lit construction puts the light in front of the face for direct task work. Both styles use extra-low-iron Belgian glass.",
          },
          {
            q: `How do I order from ${brand} in Morocco?`,
            a: "Add your chosen mirrors and sizes to your cart. When you proceed to checkout, your itemized cart is sent directly to our Casablanca WhatsApp Concierge to confirm availability, white-glove delivery across Morocco, and payment upon confirmation.",
          },
          {
            q: "What colour temperatures are available?",
            a: "3000K (warm), 4000K (neutral), and 5000K (cool). Most catalogue pieces ship with one temperature; Tri-Temp variants switch between all three with a touch or wave.",
          },
          {
            q: "What sensor controls are available?",
            a: "Wave Motion for hands-free hospitality use, and Soft-Touch on Evolution and select variants. Specify with the colour temperature at order.",
          },
          {
            q: "Is anti-fog available?",
            a: "Standard on Stone, Orso, and select pieces, and available on most other mirrors as a custom option through our Casablanca studio.",
          },
          {
            q: "How long do the LEDs last?",
            a: "80,000 hours of rated life across the range. Hotel-cycle longevity built in from day one.",
          },
          {
            q: "Where do you deliver in Morocco, and what is the warranty?",
            a: "We deliver safely across Casablanca, Marrakech, Rabat, Tangier, Fes, and Agadir. Every piece is crafted on Diamond ClearVision Belgian glass and carries a five-year warranty.",
          },
        ],
        tilesEyebrow: "Browse by Collection",
        tilesTitle: "The Collections",
        explore: "Explore",
        modalClose: "Close",
        modalTitle: "Request more information",
        modalLede: "Tell us about your project, size, city in Morocco, and timing. Our concierge replies promptly with MAD pricing and custom sizing options.",
        modalSelection: "Your Selection",
        modalName: "Name",
        modalCompany: "Company / Studio",
        modalEmail: "Email",
        modalPhone: "Phone / WhatsApp",
        modalCity: "City",
        modalProvince: "District / Region",
        modalCountry: "Country",
        modalMessage: "Message",
        modalSubmit: "Send Request",
      };
    }

    return {
      heroEyebrow: "MIROIRS LED ARCHITECTURAUX · MAROC",
      heroTitle: "Miroirs LED",
      heroSub: "Miroirs rétroéclairés et frontaux sur verre belge extra-clair — livrés partout au Maroc.",
      catEyebrow: "Explorer par Catégorie",
      catTitle: `Nos Catégories`,
      catSub:
        "Sélectionnez une catégorie ci-dessous pour filtrer la collection avec animations fluides. Livraison Gants Blancs à Casablanca, Marrakech, Rabat, Tanger et Agadir.",
      allCatName: "Tous les Miroirs",
      allCatSub: "Collection Complète",
      piecesWord: "pièces",
      showFilters: "Afficher les filtres",
      hideFilters: "Masquer les filtres",
      productsWord: "produits",
      sortBy: "Trier par :",
      sortOptions: [
        { value: "manual" as SortValue, label: "Sélection" },
        { value: "most-relevant" as SortValue, label: "Pertinence" },
        { value: "best-selling" as SortValue, label: "Meilleures ventes" },
        { value: "title-ascending" as SortValue, label: "Alphabétique, A-Z" },
        { value: "title-descending" as SortValue, label: "Alphabétique, Z-A" },
        { value: "price-ascending" as SortValue, label: "Prix croissant" },
        { value: "price-descending" as SortValue, label: "Prix décroissant" },
        { value: "created-ascending" as SortValue, label: "Plus anciens" },
        { value: "created-descending" as SortValue, label: "Nouveautés" },
      ],
      inStockOnly: "En stock uniquement",
      colorTitle: "Couleur",
      matchAll: "Tout correspondre",
      shapeTitle: "Forme",
      moreFilters: "Plus de filtres",
      clearAll: "Tout effacer",
      viewResults: "Voir les résultats",
      prev: "Précédent",
      next: "Suivant",
      tradeEyebrow: "Pour les Architectes · Maroc",
      tradeTitle: "Spécifiez le miroir LED qu'exige votre projet.",
      tradeBody:
        "Prescrits dans les villas contemporaines, suites parentales, riads, hôtels-boutiques et projets résidentiels à Casablanca, Marrakech, Rabat et Tanger. Demandez nos délais, échantillons et un devis projet en MAD.",
      reqQuoteBtn: "Demander un devis →",
      tradeBtn: "Espace Architectes",
      tradeSpecs: [
        {
          bold: "Options rétroéclairées et frontales.",
          rest: "Un halo doux derrière le verre pour l'ambiance murale, un éclairage frontal précis au quotidien.",
        },
        {
          bold: "Trois températures de lumière",
          rest: "(3000K, 4000K, 5000K) sur la majorité des modèles. Option Tri-Temp disponible.",
        },
        {
          bold: "LED 80 000 heures",
          rest: "sur toute la gamme. Longévité hôtelière intégrée dès la conception.",
        },
        {
          bold: "Commandes intégrées.",
          rest: "Capteurs sans contact Wave Motion ou effleurement Soft-Touch avec antibuée.",
        },
        {
          bold: "Verre belge extra-clair.",
          rest: "Substrat Diamond ClearVision sans reflet vert. Garantie 5 ans et livraison partout au Maroc.",
        },
      ],
      faqEyebrow: "Questions",
      faqBefore: "À propos des miroirs ",
      faqItalic: "LED",
      faqAfter: ` ${brand}.`,
      faqs: [
        {
          q: "Qu'est-ce qu'un miroir de salle de bain LED architectural ?",
          a: "Un miroir dont la source lumineuse est intégrée directement au cœur de la pièce. La version rétroéclairée projette un halo apaisant sur le mur (tadelakt, marbre, zellige), tandis que l'éclairage frontal offre une lumière directe idéale. Tous nos modèles utilisent un verre belge extra-clair.",
        },
        {
          q: `Comment commander sur ${brand} au Maroc ?`,
          a: "Ajoutez librement vos miroirs et dimensions au panier : aucun paiement par carte n'est demandé en ligne. En validant votre panier, votre récapitulatif complet est envoyé sur WhatsApp à notre conciergerie de Casablanca pour confirmer la disponibilité et la livraison.",
        },
        {
          q: "Quelles températures de couleur proposez-vous ?",
          a: "3000K (blanc chaud), 4000K (neutre naturel) et 5000K (lumière du jour). Les versions Tri-Temp permettent d'alterner entre les trois ambiances d'un simple geste.",
        },
        {
          q: "Quels capteurs d'allumage sont disponibles ?",
          a: "Capteur sans contact Wave Motion (idéal en hôtellerie et suites) et commande tactile discrète Soft-Touch intégrée au verre.",
        },
        {
          q: "Le film antibuée est-il inclus ?",
          a: "Inclus de série sur de nombreux modèles (Stone, Orso, Acari) et disponible en option sur mesure pour garantir un miroir parfaitement net après la douche.",
        },
        {
          q: "Quelle est la durée de vie des LED ?",
          a: "80 000 heures certifiées sur l'ensemble de la collection, offrant une fiabilité durable aussi bien en résidence privée qu'en établissement hôtelier.",
        },
        {
          q: "Dans quelles villes du Maroc livrez-vous et quelle est la garantie ?",
          a: "Nous livrons avec soin à Casablanca, Marrakech, Rabat, Tanger, Fès, Agadir et dans tout le Royaume. Chaque miroir bénéficie d'une garantie complète de 5 ans.",
        },
      ],
      tilesEyebrow: "Parcourir par Collection",
      tilesTitle: "Les Collections",
      explore: "Explorer",
      modalClose: "Fermer",
      modalTitle: "Demander un devis sur mesure",
      modalLede: "Précisez votre projet, les dimensions souhaitées et votre ville au Maroc. Notre conciergerie vous répond rapidement sur WhatsApp avec un chiffrage en MAD.",
      modalSelection: "Votre Sélection",
      modalName: "Nom complet",
      modalCompany: "Cabinet / Société",
      modalEmail: "E-mail",
      modalPhone: "Téléphone / WhatsApp",
      modalCity: "Ville",
      modalProvince: "Quartier / Région",
      modalCountry: "Pays",
      modalMessage: "Message & dimensions",
      modalSubmit: "Envoyer la demande",
    };
  }, [locale, brand]);

  const scopedProducts = useMemo(() => {
    if (
      selectedCategorySlug === "all" ||
      selectedCategorySlug === "led-mirrors"
    ) {
      return products;
    }
    return products.filter((p) => p.categorySlug === selectedCategorySlug);
  }, [products, selectedCategorySlug]);

  const shapeFacets = useMemo(() => {
    const map = new Map<string, number>();
    scopedProducts.forEach((p) => {
      const s = p.subcategory?.trim() || "Rectangular";
      map.set(s, (map.get(s) || 0) + 1);
    });
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [scopedProducts]);

  const colorFacets = [
    { hex: "#000000", label: "Noir Mat" },
    { hex: "#B87A3D", label: "Bronze Brossé" },
    { hex: "#F7F7F7", label: "Halo Givré" },
    { hex: "#C8961E", label: "Laiton Doré" },
    { hex: "#7E7E7E", label: "Titane" },
    { hex: "#CFCFCF", label: "Chrome" },
  ];

  const moreTagFacets = useMemo(() => {
    const counts = new Map<string, number>();
    scopedProducts.forEach((p) => {
      const tags = (p.materials || "")
        .split(",")
        .map((tag) => tag.trim().toLowerCase())
        .filter(Boolean);
      tags.forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
    });
    return Array.from(counts.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 14);
  }, [scopedProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...scopedProducts];

    if (initialQuery.trim()) {
      const q = initialQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.materials.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q)
      );
    }

    if (inStockOnly) {
      list = list.filter((p) => p.stock > 3 && p.price > 0);
    }

    if (selectedShapes.length > 0) {
      list = list.filter((p) => selectedShapes.includes(p.subcategory || "Rectangular"));
    }

    if (selectedColors.length > 0) {
      list = list.filter((p) =>
        selectedColors.some((hex) =>
          (p.variants || []).some((v) => (v.finishHex || "").toUpperCase() === hex.toUpperCase())
        )
      );
    }

    if (selectedTags.length > 0) {
      list = list.filter((p) => {
        const pTags = (p.materials || "")
          .split(",")
          .map((tag) => tag.trim().toLowerCase());
        return selectedTags.every((tag) => pTags.includes(tag));
      });
    }

    if (sortBy === "title-ascending") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === "title-descending") list.sort((a, b) => b.name.localeCompare(a.name));
    else if (sortBy === "price-ascending")
      list.sort((a, b) => (a.price || 999999) - (b.price || 999999));
    else if (sortBy === "price-descending") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "best-selling")
      list.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));

    return list;
  }, [
    scopedProducts,
    initialQuery,
    inStockOnly,
    selectedShapes,
    selectedColors,
    selectedTags,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategorySlug);

  const handleCategoryClick = (slug: string) => {
    setSelectedCategorySlug(slug);
    setSelectedShapes([]);
    setSelectedColors([]);
    setSelectedTags([]);
    setPage(slug === "all" && isLandingPage ? 2 : 1);
    setAnimKey((k) => k + 1);
  };

  const changePage = (nextPage: number) => {
    const target = Math.min(Math.max(1, nextPage), totalPages);
    setPage(target);
    setAnimKey((k) => k + 1);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("page", String(target));
      window.history.replaceState({}, "", url.toString());
      const top =
        (gridTopRef.current?.getBoundingClientRect().top || 0) + window.scrollY - 90;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  const openQuoteModal = (selection: string) => {
    setQuoteSelection(selection);
    setQuoteForm((prev) => ({
      ...prev,
      message:
        prev.message ||
        (locale === "ar"
          ? `أود الاستفسار عن ${selection}. `
          : locale === "en"
            ? `I am interested in ${selection}. `
            : `Je souhaite un devis pour ${selection}. `),
    }));
    setQuoteModalOpen(true);
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSubmitting(true);
    try {
      await fetch("/api/trade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quoteForm.name,
          company: quoteForm.company || "Projet Privé",
          email: quoteForm.email,
          phone: quoteForm.phone,
          projectType: quoteSelection,
          notes: `${quoteForm.city} ${quoteForm.province} ${quoteForm.country} — ${quoteForm.message}`,
        }),
      });
    } catch {
      // Proceed to WhatsApp
    }

    const msg = [
      `*Demande de Devis — ${brand} Maroc*`,
      `Sélection: ${quoteSelection}`,
      `Nom: ${quoteForm.name}`,
      quoteForm.company ? `Société: ${quoteForm.company}` : null,
      `Email: ${quoteForm.email}`,
      `Tél: ${quoteForm.phone}`,
      quoteForm.city ? `Ville: ${quoteForm.city} ${quoteForm.province} (${quoteForm.country})` : null,
      quoteForm.message ? `Message: ${quoteForm.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = buildWhatsAppUrl(settings.whatsappNumber, msg);
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setQuoteSubmitting(false);
    setQuoteModalOpen(false);
    showToast("WhatsApp Concierge");
  };

  const currentSortLabel =
    t.sortOptions.find((o) => o.value === sortBy)?.label || t.sortOptions[1].label;

  const activeFilterCount =
    (inStockOnly ? 1 : 0) +
    selectedShapes.length +
    selectedColors.length +
    selectedTags.length;

  const toggleArr = (val: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setPage(1);
    setAnimKey((k) => k + 1);
    setter((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  const renderFilterSidebar = () => (
    <div className="divide-y divide-black/10 text-sm">
      <div className="py-5 flex items-center justify-between gap-4">
        <span className="text-[15px] font-normal text-[#171717]">{t.inStockOnly}</span>
        <button
          type="button"
          role="switch"
          aria-checked={inStockOnly}
          onClick={() => {
            setInStockOnly((v) => !v);
            setPage(1);
            setAnimKey((k) => k + 1);
          }}
          className={`relative inline-flex h-[24px] w-[44px] shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer ${
            inStockOnly ? "bg-[#171717]" : "bg-[#E2E2E2]"
          }`}
        >
          <span
            className={`inline-block h-[18px] w-[18px] rounded-full bg-white shadow-xs transition-transform duration-200 ${
              inStockOnly
                ? locale === "ar"
                  ? "-translate-x-[22px]"
                  : "translate-x-[22px]"
                : locale === "ar"
                  ? "-translate-x-[3px]"
                  : "translate-x-[3px]"
            }`}
          />
        </button>
      </div>

      <div className="py-5">
        <button
          type="button"
          onClick={() => setOpenGroups((g) => ({ ...g, color: !g.color }))}
          className="w-full flex items-start justify-between text-start cursor-pointer"
        >
          <div>
            <p className="text-[15px] font-normal text-[#171717]">{t.colorTitle}</p>
            <p className="text-[12px] text-[#888b8d] mt-0.5">{t.matchAll}</p>
          </div>
          {openGroups.color ? (
            <ChevronUp className="w-4 h-4 text-[#171717] mt-1" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#171717] mt-1" />
          )}
        </button>
        {openGroups.color && (
          <div className="pt-4 flex flex-wrap gap-2.5">
            {colorFacets.map((c) => {
              const active = selectedColors.includes(c.hex);
              return (
                <button
                  key={c.hex}
                  type="button"
                  title={c.label}
                  onClick={() => toggleArr(c.hex, setSelectedColors)}
                  className={`w-8 h-8 border flex items-center justify-center cursor-pointer transition-all ${
                    active
                      ? "ring-2 ring-[#171717] ring-offset-2 border-black/30"
                      : "border-black/15 hover:border-black"
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  {active && <Check className="w-3.5 h-3.5 text-white drop-shadow" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="py-5">
        <button
          type="button"
          onClick={() => setOpenGroups((g) => ({ ...g, shape: !g.shape }))}
          className="w-full flex items-center justify-between text-start cursor-pointer"
        >
          <span className="text-[15px] font-normal text-[#171717]">{t.shapeTitle}</span>
          {openGroups.shape ? (
            <ChevronUp className="w-4 h-4 text-[#171717]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#171717]" />
          )}
        </button>
        {openGroups.shape && (
          <div className="pt-4 space-y-3">
            {shapeFacets.map((s) => {
              const checked = selectedShapes.includes(s.name);
              return (
                <label
                  key={s.name}
                  className="flex items-center gap-3 cursor-pointer select-none group"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleArr(s.name, setSelectedShapes)}
                    className="w-[17px] h-[17px] rounded-[3px] border border-black/20 accent-[#171717] cursor-pointer"
                  />
                  <span className="text-[14px] text-[#171717] group-hover:opacity-70">
                    {s.name} <span className="text-[#888b8d]">({s.count})</span>
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {moreTagFacets.length > 0 && (
        <div className="py-5">
          <button
            type="button"
            onClick={() => setOpenGroups((g) => ({ ...g, more: !g.more }))}
            className="w-full flex items-start justify-between text-start cursor-pointer"
          >
            <div>
              <p className="text-[15px] font-normal text-[#171717]">{t.moreFilters}</p>
              <p className="text-[12px] text-[#888b8d] mt-0.5">{t.matchAll}</p>
            </div>
            {openGroups.more ? (
              <ChevronUp className="w-4 h-4 text-[#171717] mt-1" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#171717] mt-1" />
            )}
          </button>
          {openGroups.more && (
            <div className="pt-4 space-y-3 max-h-72 overflow-y-auto pe-2">
              {moreTagFacets.map((tagItem) => {
                const checked = selectedTags.includes(tagItem.tag);
                return (
                  <label
                    key={tagItem.tag}
                    className="flex items-center gap-3 cursor-pointer select-none group"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleArr(tagItem.tag, setSelectedTags)}
                      className="w-[17px] h-[17px] rounded-[3px] border border-black/20 accent-[#171717] cursor-pointer"
                    />
                    <span className="text-[14px] text-[#171717] group-hover:opacity-70">
                      {tagItem.tag} <span className="text-[#888b8d]">({tagItem.count})</span>
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeFilterCount > 0 && (
        <div className="pt-5">
          <button
            type="button"
            onClick={() => {
              setInStockOnly(false);
              setSelectedShapes([]);
              setSelectedColors([]);
              setSelectedTags([]);
              setPage(1);
              setAnimKey((k) => k + 1);
            }}
            className="w-full py-3 px-4 border border-[#171717] text-[11px] uppercase tracking-[0.14em] font-medium text-[#171717] hover:bg-[#171717] hover:text-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.clearAll}</span>
          </button>
        </div>
      )}
    </div>
  );

  const displayCollectionTiles = useMemo(() => {
    if (categories.length >= 3) {
      return categories.slice(0, 3).map((c, idx) => ({
        slug: c.slug,
        tagline: getCatName(c).split(" ")[0],
        name: getCatName(c),
        countText: `${c.productCount || FALLBACK_COLLECTION_TILES[idx]?.count || 6} ${t.piecesWord}`,
        image: c.image || FALLBACK_COLLECTION_TILES[idx]?.image,
      }));
    }
    return FALLBACK_COLLECTION_TILES.map((tile) => ({
      ...tile,
      countText: `${tile.count} ${t.piecesWord}`,
    }));
  }, [categories, locale, t.piecesWord]);

  return (
    <div className="bg-white text-[#000202]">
      {/* =====================================================================
          1. EXACT CLARIS FULL-BLEED LED MIRROR HERO
         ===================================================================== */}
      <section className="relative w-full min-h-[90vh] flex items-end overflow-hidden bg-[#0c0a07]">
        <motion.img
          initial={{ scale: 1.03, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          src={
            activeCategoryObj?.heroImage ||
            "https://www.clariscompany.com/cdn/shop/files/claris-evolution-bathroom-hero.webp?v=1779979454&width=2400"
          }
          alt={activeCategoryObj ? getCatName(activeCategoryObj) : t.heroTitle}
          className="hidden md:block absolute inset-0 w-full h-full object-cover object-center"
        />

        <img
          src={
            activeCategoryObj?.heroImage ||
            "https://www.clariscompany.com/cdn/shop/files/evolution-bathroom-portrait.webp?v=1779304294&width=1400"
          }
          alt={activeCategoryObj ? getCatName(activeCategoryObj) : t.heroTitle}
          className="block md:hidden absolute inset-0 w-full h-full object-cover object-center"
        />

        <div
          className="hidden md:block absolute inset-0 pointer-events-none z-[1]"
          style={{
            background:
              locale === "ar"
                ? "linear-gradient(to left, rgba(12, 10, 7, 0.88) 0%, rgba(12, 10, 7, 0.65) 30%, rgba(12, 10, 7, 0.25) 60%, transparent 100%)"
                : "linear-gradient(to right, rgba(12, 10, 7, 0.88) 0%, rgba(12, 10, 7, 0.65) 30%, rgba(12, 10, 7, 0.25) 60%, transparent 100%)",
          }}
        />
        <div
          className="block md:hidden absolute inset-0 pointer-events-none z-[1]"
          style={{
            background:
              "linear-gradient(to top, rgba(12, 10, 7, 0.95) 0%, rgba(12, 10, 7, 0.65) 40%, transparent 100%)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.3, 1, 0.3, 1] }}
          className="relative z-[2] px-[28px] pb-[80px] md:px-[52px] md:pb-[128px] max-w-[620px] text-white"
        >
          <span
            className="block text-[10px] uppercase tracking-[4px] mb-[20px]"
            style={{ color: "rgba(210, 180, 120, 0.75)" }}
          >
            {activeCategoryObj ? getCatName(activeCategoryObj) : t.heroEyebrow}
          </span>

          <h1 className="font-editorial font-normal text-[clamp(44px,6vw,92px)] leading-[0.94] tracking-[-1.5px] text-white m-0 mb-[24px]">
            {activeCategoryObj ? getCatName(activeCategoryObj) : t.heroTitle}
          </h1>

          <p
            className="italic font-light text-[15px] m-0"
            style={{ color: "rgba(255, 255, 255, 0.58)" }}
          >
            {activeCategoryObj ? getCatDesc(activeCategoryObj) : t.heroSub}
          </p>
        </motion.div>
      </section>

      {/* =====================================================================
          2. IMAGE 2 REPLACEMENT: ANIMATED LUXURY CATEGORIES SHOWCASE (IMAGE + TEXT)
         ===================================================================== */}
      <section className="relative bg-[#ffffff] text-[#000202] py-[clamp(52px,6.5vw,92px)] px-5 lg:px-12 overflow-hidden">
        <ZelligeWhiteBackdrop />
        <div className="relative z-10 max-w-[1900px] mx-auto">
          {/* Top Editorial Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, ease: [0.3, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-[10px] text-[11px] font-medium tracking-[0.18em] uppercase text-[#7a5f3e] mb-4">
                <span className="w-[24px] h-[1px] bg-[#7a5f3e] inline-block" />
                <span>{t.catEyebrow}</span>
              </div>

              <h2 className="font-editorial font-normal text-[clamp(36px,4.6vw,68px)] leading-[0.98] tracking-[-0.02em] text-[#000202] m-0">
                {activeCategoryObj ? getCatName(activeCategoryObj) : t.catTitle}
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.3, 1, 0.3, 1] }}
              className="text-[15px] leading-[1.65] font-light text-[#000202]/72 max-w-[52ch] m-0"
            >
              {activeCategoryObj ? getCatDesc(activeCategoryObj) : t.catSub}
            </motion.p>
          </div>

          {/* Animated Categories Strip: Single-line Horizontal Scroll on Mobile, 7-Col Grid on Desktop */}
          <div className="flex flex-nowrap overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar -mx-5 px-5 pb-4 gap-3.5 sm:gap-4 lg:grid lg:grid-cols-7 lg:gap-5 lg:mx-0 lg:px-0 lg:pb-0 lg:overflow-visible">
            {/* "All Mirrors" Card */}
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, ease: [0.3, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => handleCategoryClick("all")}
              className={`shrink-0 w-[172px] sm:w-[210px] lg:w-auto snap-start group relative text-start flex flex-col overflow-hidden bg-[#f4f3f0] transition-shadow duration-300 cursor-pointer ${
                selectedCategorySlug === "all"
                  ? "shadow-[0_18px_40px_-14px_rgba(0,0,0,0.18)] ring-1 ring-[#000202]"
                  : "hover:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.12)]"
              }`}
            >
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-t-[12px] bg-[#1a1917]">
                <img
                  src="https://www.clariscompany.com/cdn/shop/files/claris-evolution-bathroom-hero.webp?v=1779979454&width=1200"
                  alt={t.allCatName}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.3,1,0.3,1)] group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <span className="absolute top-2.5 end-2.5 px-2 py-0.5 rounded-full bg-white/90 text-[#101820] text-[10px] font-medium tracking-[0.08em]">
                  {products.length}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between relative">
                <div>
                  <span className="block text-[9.5px] uppercase tracking-[0.16em] text-[#7a5f3e] font-medium mb-1">
                    {brand}
                  </span>
                  <span className="reversed-link font-editorial text-[18px] leading-[1.15] text-[#101820] inline-block">
                    {t.allCatName}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#3a4d5c]">
                  <span>{t.allCatSub}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>

                {selectedCategorySlug === "all" && (
                  <motion.span
                    layoutId="noor-active-category-bar"
                    transition={{ duration: 0.4, ease: [0.3, 1, 0.3, 1] }}
                    className="absolute bottom-0 inset-x-0 h-[3px] bg-[#000202]"
                  />
                )}
              </div>
            </motion.button>

            {/* Dynamic Categories from Database */}
            {categories.slice(0, 6).map((cat, idx) => {
              const isSelected = selectedCategorySlug === cat.slug;
              const catName = getCatName(cat);
              const catDesc = getCatDesc(cat);
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{
                    duration: 0.5,
                    delay: (idx + 1) * 0.055,
                    ease: [0.3, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => handleCategoryClick(cat.slug)}
                  className={`shrink-0 w-[172px] sm:w-[210px] lg:w-auto snap-start group relative text-start flex flex-col overflow-hidden bg-[#f4f3f0] transition-shadow duration-300 cursor-pointer ${
                    isSelected
                      ? "shadow-[0_18px_40px_-14px_rgba(0,0,0,0.18)] ring-1 ring-[#000202]"
                      : "hover:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.12)]"
                  }`}
                >
                  <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-t-[12px] bg-[#2a2825]">
                    <img
                      src={
                        cat.image ||
                        FALLBACK_COLLECTION_TILES[idx % FALLBACK_COLLECTION_TILES.length].image
                      }
                      alt={catName}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.3,1,0.3,1)] group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                    <span className="absolute top-2.5 end-2.5 px-2 py-0.5 rounded-full bg-white/90 text-[#101820] text-[10px] font-medium tracking-[0.08em]">
                      {cat.productCount || 0}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between relative">
                    <div>
                      <span className="block text-[9.5px] uppercase tracking-[0.16em] text-[#7a5f3e] font-medium mb-1 truncate">
                        0{idx + 1} · {brand}
                      </span>
                      <span className="reversed-link font-editorial text-[18px] leading-[1.15] text-[#101820] inline-block line-clamp-1">
                        {catName}
                      </span>
                      <p className="text-[11.5px] leading-[1.45] text-[#4A4F54] line-clamp-2 mt-1.5 mb-0 font-light">
                        {catDesc}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#3a4d5c]">
                      <span>
                        {cat.productCount || 0} {t.piecesWord}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>

                    {isSelected && (
                      <motion.span
                        layoutId="noor-active-category-bar"
                        transition={{ duration: 0.4, ease: [0.3, 1, 0.3, 1] }}
                        className="absolute bottom-0 inset-x-0 h-[3px] bg-[#000202]"
                      />
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. EXACT CLARIS FACETS TOPBAR + MORPHING "Sort by:" WIDGET + 4-COL GRID
         ===================================================================== */}
      <div ref={gridTopRef} className="relative overflow-hidden">
        <ZelligeWhiteBackdrop />
        <div className="relative z-10 pt-2 pb-20 max-w-[1900px] mx-auto px-5 lg:px-12">
        <div className="border-t border-[#000000] border-b border-black/12 py-[16px] mb-[clamp(24px,4vw,48px)] flex flex-wrap items-center justify-between gap-4 relative z-20">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className={`hidden xl:inline-flex items-center gap-2.5 px-4 py-3 border text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer transition-colors ${
                filtersOpen
                  ? "border-[#101820] bg-[#101820] text-white"
                  : "border-black/15 text-[#101820] hover:border-[#101820]"
              }`}
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 22 20"
                stroke="currentColor"
                strokeWidth={1.5}
                fill="none"
              >
                <path
                  strokeLinecap="round"
                  d="M1.5 14H4M4 14C4 15.6569 5.34315 17 7 17C8.65685 17 10 15.6569 10 14C10 12.3431 8.65685 11 7 11C5.34315 11 4 12.3431 4 14ZM18 6H20.5M18 6C18 7.65685 16.6569 9 15 9C13.3431 9 12 7.65685 12 6C12 4.34315 13.3431 3 15 3C16.6569 3 18 4.34315 18 6ZM13 14H20.5M1.5 6H9"
                />
              </svg>
              <span>{filtersOpen ? t.hideFilters : t.showFilters}</span>
              {activeFilterCount > 0 && <span>({activeFilterCount})</span>}
            </button>

            <p
              id="ProductCount"
              className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#888b8d] m-0"
            >
              {filteredProducts.length} {t.productsWord}
            </p>

            {selectedCategorySlug !== "all" && (
              <button
                type="button"
                onClick={() => handleCategoryClick("all")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f4f3f0] text-[#101820] text-[10.5px] uppercase tracking-[0.12em] font-medium hover:bg-[#e4e2dc] transition-colors cursor-pointer"
              >
                <span>{activeCategoryObj ? getCatName(activeCategoryObj) : selectedCategorySlug}</span>
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Exact Claris Morphing Sort-by Button & Expanding Listbox */}
          <div className="inline-flex items-center gap-5" ref={sortWrapRef}>
            <span className="text-[14px] text-[#171717] hidden sm:inline">{t.sortBy}</span>

            <div className="relative h-[52px] min-w-[210px]">
              {!sortOpen ? (
                <button
                  type="button"
                  onClick={() => setSortOpen(true)}
                  className="claris-hover-btn group w-full h-[52px] px-6 border-[1.5px] border-black/15 hover:border-[#171717] bg-white text-[#101820] hover:text-white flex items-center justify-between gap-5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 cursor-pointer"
                >
                  <span className="claris-btn-fill" />
                  <span className="relative z-10">{currentSortLabel}</span>
                  <span className="relative z-10 w-[6px] h-[6px] rounded-full bg-current transition-transform duration-300 group-hover:scale-125" />
                </button>
              ) : (
                <motion.div
                  initial={{ opacity: 0.7, scale: 0.94, width: 220 }}
                  animate={{ opacity: 1, scale: 1, width: 320 }}
                  transition={{ duration: 0.45, ease: [0.3, 1, 0.3, 1] }}
                  className="absolute top-0 end-0 z-40 w-[320px] bg-[#171717] text-white p-7 shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs uppercase tracking-[0.16em] text-white/45">
                      {t.sortBy}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSortOpen(false)}
                      aria-label="Close sort"
                      className="w-10 h-10 rounded-full bg-white text-[#171717] flex items-center justify-center cursor-pointer transition-transform duration-300 hover:-rotate-90"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <ul className="flex flex-col gap-2.5 text-start">
                    {t.sortOptions.map((opt, idx) => {
                      const checked = sortBy === opt.value;
                      return (
                        <motion.li
                          key={opt.value}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.04 * idx }}
                          className="relative flex items-center justify-between"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSortBy(opt.value);
                              setPage(1);
                              setAnimKey((k) => k + 1);
                              setSortOpen(false);
                            }}
                            className={`text-[18px] font-normal text-start transition-opacity cursor-pointer ${
                              checked
                                ? "opacity-40 pointer-events-none"
                                : "reversed-link text-white hover:opacity-100"
                            }`}
                          >
                            {opt.label}
                          </button>
                          {checked && (
                            <span className="w-[6px] h-[6px] rounded-full bg-white shrink-0" />
                          )}
                        </motion.li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Mobile "Show filters" Floating Button */}
        <div className="fixed bottom-6 inset-x-0 z-30 flex justify-center pointer-events-none xl:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="pointer-events-auto px-6 py-3.5 bg-[#171717] text-white text-xs font-medium tracking-[0.08em] shadow-xl inline-flex items-center gap-2.5 cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 22 20"
              stroke="currentColor"
              strokeWidth={1.5}
              fill="none"
            >
              <path
                strokeLinecap="round"
                d="M1.5 14H4M4 14C4 15.6569 5.34315 17 7 17C8.65685 17 10 15.6569 10 14C10 12.3431 8.65685 11 7 11C5.34315 11 4 12.3431 4 14ZM18 6H20.5M18 6C18 7.65685 16.6569 9 15 9C13.3431 9 12 7.65685 12 6C12 4.34315 13.3431 3 15 3C16.6569 3 18 4.34315 18 6ZM13 14H20.5M1.5 6H9"
              />
            </svg>
            <span>{t.showFilters}</span>
            {activeFilterCount > 0 && <span>({activeFilterCount})</span>}
          </button>
        </div>

        {/* Content Flex: Collapsible Desktop Facets + 4-Col Card Grid */}
        <div className="flex items-start gap-[clamp(32px,3vw,56px)]">
          <AnimatePresence initial={false}>
            {filtersOpen && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 310, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.3, 1, 0.3, 1] }}
                className="hidden xl:block shrink-0 overflow-hidden"
              >
                <div className="w-[290px]">{renderFilterSidebar()}</div>
              </motion.aside>
            )}
          </AnimatePresence>

          <div className="flex-1 min-w-0">
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                filtersOpen ? "lg:grid-cols-3" : "lg:grid-cols-4"
              } gap-x-[clamp(16px,2vw,24px)] gap-y-[clamp(48px,5vw,64px)]`}
            >
              {paginatedProducts.map((prod, idx) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  index={idx}
                  animKey={animKey}
                  onOpenQuote={openQuoteModal}
                />
              ))}
            </div>

            {/* Exact Claris Centered Circle Pagination */}
            {totalPages > 1 && (
              <div className="pt-[clamp(40px,5vw,64px)] flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[15px]">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => changePage(safePage - 1)}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 font-medium text-[#171717] hover:opacity-65 disabled:opacity-30 cursor-pointer disabled:cursor-default transition-opacity"
                >
                  <svg
                    className={`w-4 h-4 ${locale === "ar" ? "rotate-180" : ""}`}
                    viewBox="0 0 21 20"
                    stroke="currentColor"
                    strokeWidth={1.3}
                    fill="none"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.996 10h-15M2.996 10l5.833 5.833M2.996 10l5.833-5.833"
                    />
                  </svg>
                  <span>{t.prev}</span>
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => {
                  const isCurrent = pNum === safePage;
                  return (
                    <button
                      key={pNum}
                      type="button"
                      onClick={() => changePage(pNum)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        isCurrent
                          ? "bg-[#171717] text-white font-medium pointer-events-none"
                          : "text-[#171717] hover:bg-[#f4f3f0]"
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => changePage(safePage + 1)}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 font-medium text-[#171717] hover:opacity-65 disabled:opacity-30 cursor-pointer disabled:cursor-default transition-opacity"
                >
                  <span>{t.next}</span>
                  <svg
                    className={`w-4 h-4 ${locale === "ar" ? "rotate-180" : ""}`}
                    viewBox="0 0 21 20"
                    stroke="currentColor"
                    strokeWidth={1.3}
                    fill="none"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 10H18M18 10L12.1667 4.16675M18 10L12.1667 15.8334"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>

      {/* =====================================================================
          4. EXACT CLARIS "FOR THE TRADE / SPECIFY" SECTION (.terra-spec)
         ===================================================================== */}
      <section
        id="for-the-trade"
        className="bg-[#f4f3f0] text-[#000202] border-y border-[#e4e2dc] py-[clamp(64px,8vw,120px)] px-[clamp(20px,4vw,56px)]"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[clamp(32px,6vw,80px)] items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, ease: [0.3, 1, 0.3, 1] }}
          >
            <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#7a5f3e]">
              {t.tradeEyebrow}
            </div>

            <h2 className="font-editorial font-normal text-[clamp(28px,4vw,52px)] leading-[1.04] text-[#000202] mt-[14px] mb-0 max-w-[16ch]">
              {t.tradeTitle}
            </h2>

            <div className="text-[17px] leading-[1.65] font-light text-[#000202]/78 my-[20px] mb-[28px] max-w-[46ch]">
              <p>{t.tradeBody}</p>
            </div>

            <div className="flex flex-wrap gap-[14px]">
              <button
                type="button"
                onClick={() => openQuoteModal(t.reqQuoteBtn)}
                className="inline-flex items-center gap-2 uppercase tracking-[0.16em] text-[11px] font-medium px-[26px] py-[16px] bg-[#000202] text-white border border-[#000202] hover:opacity-86 transition-opacity cursor-pointer"
              >
                <span>{t.reqQuoteBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => openQuoteModal(t.tradeBtn)}
                className="inline-flex items-center gap-2 uppercase tracking-[0.16em] text-[11px] font-medium px-[26px] py-[16px] bg-transparent text-[#000202] border border-[#000202] hover:bg-[#000202] hover:text-[#f4f3f0] transition-colors duration-200 cursor-pointer"
              >
                <span>{t.tradeBtn}</span>
              </button>
            </div>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.3, 1, 0.3, 1] }}
            className="list-none m-0 p-0"
          >
            {t.tradeSpecs.map((row, idx, arr) => (
              <li
                key={idx}
                className={`flex items-start gap-[14px] py-[14px] text-[14px] leading-[1.5] text-[#000202]/85 ${
                  idx < arr.length - 1 ? "border-b border-[#e4e2dc]" : ""
                }`}
              >
                <span className="w-[8px] h-[1px] bg-[#7a5f3e] shrink-0 mt-[11px]" />
                <p className="m-0">
                  <strong className="font-medium text-[#000202]">{row.bold}</strong> {row.rest}
                </p>
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* =====================================================================
          5. EXACT CLARIS "QUESTIONS / About LED mirrors." FAQ (.terra-faq)
         ===================================================================== */}
      <section
        id="about-questions"
        className="relative overflow-hidden bg-[#ffffff] text-[#000202] py-[clamp(64px,8vw,120px)] px-[clamp(20px,4vw,56px)]"
      >
        <ZelligeWhiteBackdrop />
        <div className="relative z-10 max-w-[1440px] mx-auto">
          <header className="border-t border-[#000000] pt-[24px] mb-[24px]">
            <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#000202]/55">
              {t.faqEyebrow}
            </div>
            <h2 className="font-editorial font-normal text-[clamp(28px,4vw,48px)] leading-[1.05] mt-[12px] mb-0 text-[#000202]">
              {t.faqBefore}
              <em className="italic opacity-55">{t.faqItalic}</em>
              {t.faqAfter}
            </h2>
          </header>

          <div className="border-t border-[#b8b5ae]">
            {t.faqs.map((faq, idx) => {
              const isOpen = Boolean(openFaqs[idx]);
              return (
                <div key={idx} className="border-b border-[#b8b5ae]">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="w-full py-[22px] flex items-center justify-between gap-6 text-start text-[15px] font-medium leading-[1.3] text-[#000202] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span className="terra-faq-plus" data-open={isOpen} aria-hidden="true" />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.3, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-[22px] text-[15px] leading-[1.7] text-[#000202]/72 max-w-[64ch]">
                          <p className="m-0">{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. EXACT CLARIS DARK CHARCOAL "THE COLLECTIONS" TILES (.cct-tiles)
         ===================================================================== */}
      <section
        id="the-collections"
        className="bg-[#1a1917] py-[48px] px-[20px] md:py-[60px] md:px-[32px] lg:py-[80px] lg:px-[60px]"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="mb-[40px]">
            <span className="block text-[10px] tracking-[3px] uppercase font-medium text-[#b8926a] mb-[16px]">
              {t.tilesEyebrow}
            </span>
            <h2 className="font-editorial font-normal text-[clamp(28px,3vw,52px)] leading-[1.06] tracking-[-0.03em] text-white m-0">
              {t.tilesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[16px]">
            {displayCollectionTiles.map((tile) => (
              <Link
                key={tile.slug}
                href={`/collections/${tile.slug}`}
                className="group relative block overflow-hidden rounded-[6px] aspect-[4/3] sm:aspect-[3/4] bg-[#2a2825]"
              >
                <div className="absolute inset-0">
                  <img
                    src={tile.image}
                    alt={tile.name}
                    loading="lazy"
                    className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to bottom, transparent 35%, rgba(0,0,0,0.55) 100%)",
                  }}
                />

                <div className="absolute bottom-0 inset-x-0 p-[28px] pb-[32px] text-start">
                  <span className="block text-[9px] tracking-[2px] uppercase font-medium text-white/60 mb-[8px]">
                    {tile.tagline}
                  </span>
                  <h3 className="font-editorial font-normal text-[clamp(18px,1.6vw,24px)] tracking-[-0.02em] leading-[1.15] text-white m-0 mb-[8px]">
                    {tile.name}
                  </h3>
                  <span className="block text-[11px] text-white/50 mb-[16px]">
                    {tile.countText}
                  </span>
                  <span className="inline-flex items-center gap-[6px] group-hover:gap-[10px] text-[10px] tracking-[2px] uppercase font-medium text-white/70 group-hover:text-white transition-all duration-200">
                    <span>{t.explore}</span>
                    <svg
                      viewBox="0 0 24 24"
                      className={`w-[14px] h-[14px] stroke-current stroke-[1.5] fill-none ${
                        locale === "ar" ? "rotate-180" : ""
                      }`}
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. EXACT CLARIS .claris-qp (#FBF7EE) QUOTATION & TRADE MODAL
         ===================================================================== */}
      <AnimatePresence>
        {quoteModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[9999] flex items-start justify-center pt-[5vh] px-5 pb-5"
          >
            <div
              onClick={() => setQuoteModalOpen(false)}
              className="fixed inset-0 bg-[rgba(0,2,2,0.62)] backdrop-blur-[4px]"
            />

            <div className="relative z-10 w-full max-w-[640px] bg-[#FBF7EE] px-6 sm:px-[48px] pt-[56px] pb-[48px] max-h-[90vh] overflow-y-auto shadow-[0_30px_80px_-20px_rgba(0,2,2,0.4)] animate-claris-qp">
              <button
                type="button"
                onClick={() => setQuoteModalOpen(false)}
                className="absolute top-[14px] end-[14px] inline-flex items-center gap-[6px] bg-white hover:bg-[#000202] text-[#000202] hover:text-white border border-[rgba(0,2,2,0.28)] rounded-full px-[14px] py-[8px] text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">{t.modalClose}</span>
              </button>

              <div className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#7A5F3E] mb-[14px] pe-20">
                {t.tradeEyebrow}
              </div>
              <h2 className="font-editorial font-normal text-[clamp(28px,3.4vw,40px)] leading-[1.1] tracking-[-0.01em] text-[#000202] m-0 mb-[12px]">
                {t.modalTitle}
              </h2>
              <p className="text-[14px] leading-[1.6] text-[#4A4F54] m-0 mb-[28px]">
                {t.modalLede}
              </p>

              <form onSubmit={handleQuoteSubmit} className="flex flex-col gap-[16px]">
                <label className="flex flex-col gap-[6px]">
                  <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#4A4F54]">
                    {t.modalSelection}
                  </span>
                  <input
                    type="text"
                    readOnly
                    value={quoteSelection}
                    className="text-[14px] px-[16px] py-[14px] border border-[rgba(0,2,2,0.18)] bg-[#F2EBD9] text-[#000202] outline-none"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
                  <label className="flex flex-col gap-[6px]">
                    <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#4A4F54]">
                      {t.modalName} <em className="not-italic text-[#8B5A3C]">*</em>
                    </span>
                    <input
                      type="text"
                      required
                      value={quoteForm.name}
                      onChange={(e) => setQuoteForm((f) => ({ ...f, name: e.target.value }))}
                      className="text-[14px] px-[16px] py-[14px] border border-[rgba(0,2,2,0.18)] focus:border-[#8B5A3C] bg-white text-[#000202] outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-[6px]">
                    <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#4A4F54]">
                      {t.modalCompany}
                    </span>
                    <input
                      type="text"
                      value={quoteForm.company}
                      onChange={(e) => setQuoteForm((f) => ({ ...f, company: e.target.value }))}
                      className="text-[14px] px-[16px] py-[14px] border border-[rgba(0,2,2,0.18)] focus:border-[#8B5A3C] bg-white text-[#000202] outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
                  <label className="flex flex-col gap-[6px]">
                    <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#4A4F54]">
                      {t.modalEmail} <em className="not-italic text-[#8B5A3C]">*</em>
                    </span>
                    <input
                      type="email"
                      required
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm((f) => ({ ...f, email: e.target.value }))}
                      className="text-[14px] px-[16px] py-[14px] border border-[rgba(0,2,2,0.18)] focus:border-[#8B5A3C] bg-white text-[#000202] outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-[6px]">
                    <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#4A4F54]">
                      {t.modalPhone} <em className="not-italic text-[#8B5A3C]">*</em>
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="+212 6 61 48 92 10"
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm((f) => ({ ...f, phone: e.target.value }))}
                      className="text-[14px] px-[16px] py-[14px] border border-[rgba(0,2,2,0.18)] focus:border-[#8B5A3C] bg-white text-[#000202] outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-[14px]">
                  <label className="flex flex-col gap-[6px]">
                    <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#4A4F54]">
                      {t.modalCity}
                    </span>
                    <input
                      type="text"
                      placeholder="Casablanca"
                      value={quoteForm.city}
                      onChange={(e) => setQuoteForm((f) => ({ ...f, city: e.target.value }))}
                      className="text-[14px] px-[16px] py-[14px] border border-[rgba(0,2,2,0.18)] focus:border-[#8B5A3C] bg-white text-[#000202] outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-[6px]">
                    <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#4A4F54]">
                      {t.modalProvince}
                    </span>
                    <input
                      type="text"
                      value={quoteForm.province}
                      onChange={(e) => setQuoteForm((f) => ({ ...f, province: e.target.value }))}
                      className="text-[14px] px-[16px] py-[14px] border border-[rgba(0,2,2,0.18)] focus:border-[#8B5A3C] bg-white text-[#000202] outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-[6px]">
                    <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#4A4F54]">
                      {t.modalCountry}
                    </span>
                    <input
                      type="text"
                      value={quoteForm.country}
                      onChange={(e) => setQuoteForm((f) => ({ ...f, country: e.target.value }))}
                      className="text-[14px] px-[16px] py-[14px] border border-[rgba(0,2,2,0.18)] focus:border-[#8B5A3C] bg-white text-[#000202] outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-[6px]">
                  <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#4A4F54]">
                    {t.modalMessage}
                  </span>
                  <textarea
                    rows={4}
                    value={quoteForm.message}
                    onChange={(e) => setQuoteForm((f) => ({ ...f, message: e.target.value }))}
                    className="text-[14px] px-[16px] py-[14px] border border-[rgba(0,2,2,0.18)] focus:border-[#8B5A3C] bg-white text-[#000202] outline-none resize-y"
                  />
                </label>

                <button
                  type="submit"
                  disabled={quoteSubmitting}
                  className="w-full min-h-[52px] mt-2 px-7 py-4 bg-[#000202] hover:bg-[#7A5F3E] text-white text-[12px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  {quoteSubmitting ? "..." : t.modalSubmit}
                </button>

                <p className="text-[12px] text-[#4A4F54] text-center m-0 mt-1">
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="text-[#000202] border-b border-current"
                  >
                    {settings.contactEmail}
                  </a>{" "}
                  · {settings.contactPhone}
                </p>
              </form>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Slide-over Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs xl:hidden"
            />
            <motion.aside
              initial={{ x: locale === "ar" ? "100%" : "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: locale === "ar" ? "100%" : "-100%" }}
              transition={{ duration: 0.35, ease: [0.3, 1, 0.3, 1] }}
              className="fixed inset-y-0 start-0 z-50 w-[86vw] max-w-sm bg-white shadow-2xl flex flex-col xl:hidden"
            >
              <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between">
                <span className="font-editorial text-2xl">{t.showFilters}</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-9 h-9 rounded-full border border-black/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 pb-8">{renderFilterSidebar()}</div>
              <div className="p-4 border-t border-black/10">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full py-4 bg-[#171717] text-white text-xs uppercase tracking-[0.14em] font-medium cursor-pointer"
                >
                  {t.viewResults} ({filteredProducts.length})
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
