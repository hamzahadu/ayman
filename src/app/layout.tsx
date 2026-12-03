import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans, Cairo } from "next/font/google";
import "./globals.css";
import { getCategories, getSiteSettings } from "@/lib/catalog";
import { StoreProvider } from "@/context/StoreContext";
import { SiteShell } from "@/components/store/SiteShell";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const settings = await getSiteSettings(false);
    return {
      title: `LED Mirrors — ${settings.storeName}`,
      description: settings.heroSubheadline,
    };
  } catch {
    return {
      title: "LED Mirrors — Claris Architectural Collection",
      description: "Backlit and front-lit mirrors on extra-low-iron Belgian glass.",
    };
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, categories] = await Promise.all([
    getSiteSettings(false),
    getCategories(true),
  ]);

  const c = settings.themeColors;
  const themeStyle = `
    :root {
      --theme-bg: ${c.bg};
      --theme-surface: ${c.surface};
      --theme-muted: ${c.muted};
      --theme-border: ${c.border};
      --theme-text: ${c.text};
      --theme-text-muted: ${c.textMuted};
      --theme-accent: ${c.accent};
      --theme-accent-text: ${c.accentText};
      --theme-btn-bg: ${c.buttonBg};
      --theme-btn-text: ${c.buttonText};
      --theme-header-bg: ${c.headerBg};
      --theme-footer-bg: ${c.footerBg};
      --theme-footer-text: ${c.footerText};
    }
  `;

  return (
    <html
      lang={settings.defaultLanguage || "en"}
      dir={settings.defaultLanguage === "ar" ? "rtl" : "ltr"}
      className={`${dmSerif.variable} ${dmSans.variable} ${cairo.variable}`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeStyle }} />
      </head>
      <body className="antialiased th-bg th-text">
        <StoreProvider initialSettings={settings} initialCategories={categories}>
          <SiteShell>{children}</SiteShell>
        </StoreProvider>
      </body>
    </html>
  );
}
