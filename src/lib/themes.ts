export interface ThemeColors {
  bg: string;
  surface: string;
  muted: string;
  border: string;
  text: string;
  textMuted: string;
  accent: string;
  accentText: string;
  buttonBg: string;
  buttonText: string;
  headerBg: string;
  footerBg: string;
  footerText: string;
}

export interface ThemePreset {
  id: string;
  name: { fr: string; en: string; ar: string };
  description: { fr: string; en: string; ar: string };
  colors: ThemeColors;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "noor-midnight-gold",
    name: {
      fr: "Noor Minuit & Or (Défaut)",
      en: "Noor Midnight & Gold (Default)",
      ar: "نور منتصف الليل والذهب (الافتراضي)",
    },
    description: {
      fr: "Bleu nuit profond, or lumineux et blanc pur",
      en: "Deep midnight navy, luminous gold and crisp white",
      ar: "أزرق ليلي عميق، ذهب مشرق وأبيض نقي",
    },
    colors: {
      bg: "#FFFFFF",
      surface: "#FFFFFF",
      muted: "#F2F5FA",
      border: "#E2E8F0",
      text: "#0F1E38",
      textMuted: "#5A6882",
      accent: "#DDA84D",
      accentText: "#0D1B36",
      buttonBg: "#DDA84D",
      buttonText: "#0D1B36",
      headerBg: "#0D1B36",
      footerBg: "#0D1B36",
      footerText: "#FFFFFF",
    },
  },
  {
    id: "zellige-gallery-2026",
    name: {
      fr: "Zellige Architectural 2026",
      en: "Architectural Zellige 2026",
      ar: "الزليج المعماري 2026",
    },
    description: {
      fr: "Blanc galerie pur, lignes Zellige dorées & contraste noir architectural",
      en: "Pure gallery white, fine gold Zellige lines & crisp architectural black",
      ar: "أبيض معرض نقي مع خطوط زليج ذهبية دقيقة وتباين أسود معماري",
    },
    colors: {
      bg: "#FFFFFF",
      surface: "#FFFFFF",
      muted: "#F4F3F0",
      border: "#E4E2DC",
      text: "#000202",
      textMuted: "#888B8D",
      accent: "#7A5F3E",
      accentText: "#FFFFFF",
      buttonBg: "#000202",
      buttonText: "#FFFFFF",
      headerBg: "#000000",
      footerBg: "#1F1F1F",
      footerText: "#FFFFFF",
    },
  },
  {
    id: "alabaster-brass",
    name: {
      fr: "Albâtre & Laiton",
      en: "Alabaster & Brass",
      ar: "المرمر والنحاس المصقول",
    },
    description: {
      fr: "Chaleureux, architectural et lumineux",
      en: "Warm, architectural and sunlit",
      ar: "دافئ ومعماري ومشرق",
    },
    colors: {
      bg: "#FAF8F5",
      surface: "#FFFFFF",
      muted: "#F2EFE9",
      border: "#E7E1D8",
      text: "#161412",
      textMuted: "#6E6860",
      accent: "#B68D4C",
      accentText: "#161412",
      buttonBg: "#161412",
      buttonText: "#FAF8F5",
      headerBg: "#FAF8F5",
      footerBg: "#161412",
      footerText: "#FAF8F5",
    },
  },
  {
    id: "marrakech-terracotta",
    name: {
      fr: "Sable de Marrakech & Terracotta",
      en: "Marrakech Sand & Terracotta",
      ar: "رمال مراكش والطين الدافئ",
    },
    description: {
      fr: "Inspiré des riads d'exception et de l'argile",
      en: "Inspired by luxury riads and warm clay",
      ar: "مستوحى من الرياضات الفاخرة والطين الطبيعي",
    },
    colors: {
      bg: "#FBF7F2",
      surface: "#FFFFFF",
      muted: "#F3E9DF",
      border: "#E6D7C7",
      text: "#241914",
      textMuted: "#766155",
      accent: "#B85D3B",
      accentText: "#FFFFFF",
      buttonBg: "#241914",
      buttonText: "#FBF7F2",
      headerBg: "#FBF7F2",
      footerBg: "#241914",
      footerText: "#FBF7F2",
    },
  },
  {
    id: "atlas-emerald",
    name: {
      fr: "Émeraude Atlas & Ivoire",
      en: "Atlas Emerald & Ivory",
      ar: "زمرد الأطلس والعاج",
    },
    description: {
      fr: "Vert profond royal associé à l'or doux",
      en: "Deep royal emerald paired with soft gold",
      ar: "أخضر زمردي ملكي مع لمسات ذهبية هادئة",
    },
    colors: {
      bg: "#F8FAF8",
      surface: "#FFFFFF",
      muted: "#ECF1ED",
      border: "#DCE5DE",
      text: "#10231C",
      textMuted: "#536960",
      accent: "#C29B57",
      accentText: "#10231C",
      buttonBg: "#12382B",
      buttonText: "#F8FAF8",
      headerBg: "#F8FAF8",
      footerBg: "#0D241C",
      footerText: "#F8FAF8",
    },
  },
  {
    id: "majorelle-chalk",
    name: {
      fr: "Bleu Majorelle & Craie",
      en: "Majorelle Blue & Chalk",
      ar: "أزرق ماجوريل والطباشير",
    },
    description: {
      fr: "Élégance côtière contemporaine et bleu profond",
      en: "Crisp coastal luxury and deep indigo",
      ar: "أناقة ساحلية عصرية بدرجات الأزرق العميق",
    },
    colors: {
      bg: "#F7F9FC",
      surface: "#FFFFFF",
      muted: "#EDF2F8",
      border: "#DCE4EF",
      text: "#0F1B2E",
      textMuted: "#5B6B82",
      accent: "#1D4ED8",
      accentText: "#FFFFFF",
      buttonBg: "#0F1B2E",
      buttonText: "#FFFFFF",
      headerBg: "#F7F9FC",
      footerBg: "#0B1526",
      footerText: "#F7F9FC",
    },
  },
  {
    id: "obsidian-gold",
    name: {
      fr: "Nocturne Obsidienne & Or",
      en: "Obsidian Night & Gold",
      ar: "الأسود الأوبسيديان والذهب",
    },
    description: {
      fr: "Mode sombre ultra-luxe et or champagne",
      en: "Ultra-luxury dark gallery with champagne gold",
      ar: "وضع داكن فائق الفخامة مع الذهب الشامباني",
    },
    colors: {
      bg: "#111113",
      surface: "#1B1B1F",
      muted: "#242429",
      border: "#323238",
      text: "#F5F2EC",
      textMuted: "#A9A39A",
      accent: "#D4AF6A",
      accentText: "#111113",
      buttonBg: "#D4AF6A",
      buttonText: "#111113",
      headerBg: "#141417",
      footerBg: "#09090B",
      footerText: "#F5F2EC",
    },
  },
];

export const DEFAULT_THEME_COLORS: ThemeColors = THEME_PRESETS[0].colors;

export function getPresetById(id: string): ThemePreset {
  return THEME_PRESETS.find((p) => p.id === id) || THEME_PRESETS[0];
}

export function parseThemeColors(raw?: string | null, presetId?: string): ThemeColors {
  const base = getPresetById(presetId || "noor-midnight-gold").colors;
  if (!raw) return base;
  try {
    const parsed = JSON.parse(raw);
    return { ...base, ...parsed };
  } catch {
    return base;
  }
}
