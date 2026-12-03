"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";

export default function AboutPage() {
  const { settings, locale } = useStore();
  const brand = settings.storeName || "NOOR";

  const copy =
    locale === "ar"
      ? {
          eyebrow: `دار ${brand} · الدار البيضاء، المغرب`,
          heroTitle: `فن الضوء والزجاج المعماري.`,
          heroSub: `تبتكر ${brand} مرايا مضاءة بتقنية LED وقطعاً معمارية فاخرة مصممة للفلل، الفنادق والمشاريع السكنية الراقية في المغرب.`,
          sec1Eyebrow: "قصتنا",
          sec1Title: `ولدت ${brand} للارتقاء بالعمارة الداخلية المغربية.`,
          sec1P1: `في قلب الدار البيضاء، تجمع دار ${brand} بين دقة الزجاج البلجيكي فائق النقاء (Diamond ClearVision) وأنظمة الإضاءة المعمارية المتطورة التي تدوم 80,000 ساعة، لتمنح الحمامات والأجنحة الرئيسية وغرف الملابس حضوراً ضوئياً استثنائياً.`,
          sec1P2: `سواء كانت الجدران مكسوة بالتدلاكت المراكشي، الرخام الطبيعي أو الخشب المضلع، فإن كل مرآة من ${brand} تخلق هالة ضوئية دافئة ودقيقة تبرز جمال الخامات.`,
          stats: [
            { label: "الزجاج", val: "بلجيكي نقي خالٍ من الحديد" },
            { label: "العمر الافتراضي", val: "80,000 ساعة LED" },
            { label: "الضمان والتوصيل", val: "5 سنوات · جميع مدن المغرب" },
          ],
          pillarsEyebrow: "معايير نور",
          pillarsTitle: "هندسة ضوئية بلا تنازلات.",
          pillars: [
            {
              title: "زجاج Diamond ClearVision النقي",
              desc: "انعكاس نقي تماماً بدون أي مسحة خضراء، مع تفضيض خالٍ من النحاس مقاوم للرطوبة العالية.",
            },
            {
              title: "إضاءة ثلاثية الدرجات ومستشعرات ذكية",
              desc: "تحكم باللمس أو الاستشعار عن بعد مع درجات إضاءة 3000K دافئة، 4000K طبيعية و5000K نهارية ومانع ضباب مدمج.",
            },
            {
              title: "مرافقة المعماريين والطلب عبر واتساب",
              desc: `فريق ${brand} في الدار البيضاء يرافق المهندسين وأصحاب المشاريع بمقاسات خاصة وتوصيل آمن إلى مراكش، الرباط، طنجة وأكادير.`,
            },
          ],
          ctaShop: "استكشف المتجر",
          ctaContact: "تواصل معنا",
        }
      : locale === "en"
        ? {
            eyebrow: `MAISON ${brand} · CASABLANCA, MOROCCO`,
            heroTitle: "Architectural Light & Belgian Glass.",
            heroSub: `${brand} curates and specifies backlit and front-lit LED mirrors for residences, boutique hotels, riads, and developments across Morocco.`,
            sec1Eyebrow: "Our Atelier",
            sec1Title: `Designed for Morocco's finest interiors.`,
            sec1P1: `Based in Casablanca, ${brand} pairs Diamond ClearVision extra-low-iron Belgian glass with 80,000-hour architectural LED systems—bringing gallery-grade illumination to master baths, dressing rooms, and hospitality suites across Morocco.`,
            sec1P2: `Whether mounted over Moroccan tadelakt, honed travertine, or fluted walnut, every ${brand} mirror casts a calm perimeter halo while delivering crisp CRI 95+ clarity.`,
            stats: [
              { label: "Substrate", val: "Belgian, extra-low-iron" },
              { label: "Rated Life", val: "80,000-hour LED" },
              { label: "Warranty", val: "5 Years · All Morocco" },
            ],
            pillarsEyebrow: "Craft & Specification",
            pillarsTitle: "Engineered down to the millimeter.",
            pillars: [
              {
                title: "Diamond ClearVision Glass",
                desc: "True-to-skin reflection with zero green tint and copper-free moisture-sealed backing built for humid baths and coastal villas.",
              },
              {
                title: "Tri-Temp & Wave Motion Control",
                desc: "Seamless switching between 3000K warm ambient, 4000K neutral, and 5000K daylight illumination with integrated anti-fog.",
              },
              {
                title: "White-Glove Delivery Across Morocco",
                desc: `Dedicated WhatsApp concierge and bespoke sizing support for villas and hospitality projects in Casablanca, Marrakech, Rabat, Tangier, and Agadir.`,
              },
            ],
            ctaShop: "Explore Shop",
            ctaContact: "Contact Us",
          }
        : {
            eyebrow: `MAISON ${brand} · CASABLANCA, MAROC`,
            heroTitle: "L'Architecture de la Lumière.",
            heroSub: `${brand} conçoit et sélectionne des miroirs LED rétroéclairés et frontaux sur verre belge extra-clair pour les villas, riads et hôtels d'exception au Maroc.`,
            sec1Eyebrow: "Notre Maison",
            sec1Title: `Pensé pour les plus beaux intérieurs du Maroc.`,
            sec1P1: `Installée à Casablanca, la maison ${brand} associe le verre belge extra-clair Diamond ClearVision à des systèmes LED architecturaux de 80 000 heures pour sublimer les salles de bain parentales, dressings sur mesure et suites hôtelières à travers le Royaume.`,
            sec1P2: `Posé sur un mur en tadelakt, un marbre veiné ou un bois cannelé, chaque miroir ${brand} révèle la matière grâce à un halo lumineux apaisant et une fidélité chromatique absolue.`,
            stats: [
              { label: "Verre", val: "Belge extra-clair pur" },
              { label: "Longévité", val: "80 000 heures LED" },
              { label: "Garantie", val: "5 ans · Partout au Maroc" },
            ],
            pillarsEyebrow: "Savoir-Faire & Exigence",
            pillarsTitle: "Une ingénierie lumineuse sans compromis.",
            pillars: [
              {
                title: "Verre Diamond ClearVision",
                desc: "Une réflexion d'une pureté cristalline sans teinte verte, protégée par une argenture sans cuivre résistante à l'humidité.",
              },
              {
                title: "Commandes Tactiles & Tri-Temp",
                desc: "Variation fluide entre 3000K chaleureux, 4000K naturel et 5000K lumière du jour, avec système antibuée intégré.",
              },
              {
                title: "Conciergerie & Livraison au Maroc",
                desc: `Accompagnement personnalisé via WhatsApp et livraison sécurisée Gants Blancs à Casablanca, Marrakech, Rabat, Tanger et Agadir.`,
              },
            ],
            ctaShop: "Découvrir la Boutique",
            ctaContact: "Nous Contacter",
          };

  return (
    <div className="bg-white text-[#000202]">
      {/* Dark Claris Architectural Hero */}
      <section className="relative min-h-[72vh] flex items-end overflow-hidden bg-[#0c0a07]">
        <motion.img
          initial={{ scale: 1.04, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.3, 1, 0.3, 1] }}
          src="https://www.clariscompany.com/cdn/shop/files/claris-evolution-bathroom-hero.webp?v=1779979454&width=2400"
          alt={brand}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, rgba(12,10,7,0.9) 0%, rgba(12,10,7,0.65) 40%, rgba(12,10,7,0.25) 100%)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.3, 1, 0.3, 1] }}
          className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-14 pb-16 sm:pb-24 text-white"
        >
          <span
            className="block text-[10px] uppercase tracking-[4px] mb-5"
            style={{ color: "rgba(210, 180, 120, 0.78)" }}
          >
            {copy.eyebrow}
          </span>
          <h1 className="font-editorial font-normal text-[clamp(42px,5.6vw,84px)] leading-[0.95] tracking-[-0.02em] max-w-[15ch] mb-6">
            {copy.heroTitle}
          </h1>
          <p className="text-[15px] sm:text-[17px] font-light text-white/65 max-w-[52ch] leading-[1.65]">
            {copy.heroSub}
          </p>
        </motion.div>
      </section>

      {/* Editorial Story Split */}
      <section className="py-[clamp(64px,8vw,112px)] px-[clamp(20px,4vw,56px)] bg-white">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.3, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#7a5f3e]">
              <span className="w-6 h-[1px] bg-[#7a5f3e]" />
              <span>{copy.sec1Eyebrow}</span>
            </div>

            <h2 className="font-editorial text-[clamp(34px,4.5vw,60px)] leading-[1.02] tracking-[-0.02em] text-[#000202]">
              {copy.sec1Title}
            </h2>

            <p className="text-[16px] leading-[1.75] font-light text-[#000202]/78">
              {copy.sec1P1}
            </p>
            <p className="text-[16px] leading-[1.75] font-light text-[#000202]/78">
              {copy.sec1P2}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#b8b5ae]">
              {copy.stats.map((st, idx) => (
                <div key={idx}>
                  <span className="block text-[10.5px] uppercase tracking-[0.16em] text-[#000202]/55 font-medium">
                    {st.label}
                  </span>
                  <strong className="block mt-1 font-editorial font-normal text-[17px] text-[#000202]">
                    {st.val}
                  </strong>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.3, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-2 gap-4"
          >
            <div className="aspect-[3/4] rounded-[12px] overflow-hidden bg-[#f4f3f0]">
              <img
                src="https://www.clariscompany.com/cdn/shop/files/pulse-decor-square-02.webp?v=1779847171&width=1933"
                alt="NOOR Mirror Craft"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="aspect-[3/4] rounded-[12px] overflow-hidden bg-[#f4f3f0] mt-8">
              <img
                src="https://www.clariscompany.com/cdn/shop/files/orso-square-01.webp?v=1779847169&width=2000"
                alt="NOOR Architectural Bathroom"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Warm Stone 3-Pillar Craftsmanship Band */}
      <section className="bg-[#f4f3f0] border-y border-[#e4e2dc] py-[clamp(64px,8vw,112px)] px-[clamp(20px,4vw,56px)]">
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-2xl mb-14">
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#7a5f3e] mb-3">
              {copy.pillarsEyebrow}
            </span>
            <h2 className="font-editorial text-[clamp(32px,4vw,52px)] leading-[1.04] text-[#000202]">
              {copy.pillarsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {copy.pillars.map((pil, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.3, 1, 0.3, 1] }}
                className="bg-white p-8 sm:p-10 border border-[#e4e2dc] flex flex-col justify-between"
              >
                <div>
                  <span className="font-editorial text-2xl text-[#7a5f3e] block mb-4">
                    0{i + 1}
                  </span>
                  <h3 className="font-editorial text-2xl text-[#000202] mb-3">{pil.title}</h3>
                  <p className="text-[14.5px] leading-[1.7] text-[#000202]/72 font-light">
                    {pil.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#000202] text-white text-[11px] font-medium uppercase tracking-[0.18em] hover:opacity-85 transition-opacity"
            >
              {copy.ctaShop}
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border border-[#000202] text-[#000202] text-[11px] font-medium uppercase tracking-[0.18em] hover:bg-[#000202] hover:text-white transition-colors"
            >
              {copy.ctaContact}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
