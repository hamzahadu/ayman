"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function ContactPage() {
  const { settings, locale, showToast } = useStore();
  const brand = settings.storeName || "NOOR";

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    city: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const copy =
    locale === "ar"
      ? {
          eyebrow: `تواصل مع ${brand} المغرب`,
          title: "معرض الدار البيضاء وكونسيرج المشاريع.",
          sub: "سواء كنت تصمم فيلا خاصة، فندقاً أو ترغب في تأكيد مقاسات مرآة، فريقنا يرافقك مباشرة عبر واتساب وفي معرضنا بالدار البيضاء.",
          showroomTitle: "المعرض ومعلومات الاتصال",
          addressLabel: "العنوان",
          phoneLabel: "الهاتف وواتساب",
          emailLabel: "البريد الإلكتروني",
          hoursLabel: "أوقات العمل",
          waButton: "تحدث مباشرة عبر واتساب",
          formEyebrow: "رسالة أو طلب عرض سعر",
          formTitle: "أرسل تفاصيل طلبك",
          name: "الاسم الكامل *",
          company: "الشركة / مكتب الهندسة",
          email: "البريد الإلكتروني *",
          phone: "رقم الهاتف / واتساب *",
          city: "المدينة (الدار البيضاء، مراكش، الرباط...)",
          subject: "الموضوع أو الموديل المطلوب",
          message: "تفاصيل المشروع أو المقاسات المطلوبة *",
          submit: "إرسال الطلب عبر واتساب",
          sending: "جارٍ الإرسال...",
          sentToast: "تم إرسال طلبك بنجاح",
        }
      : locale === "en"
        ? {
            eyebrow: `CONTACT ${brand} MOROCCO`,
            title: "Casablanca Showroom & Project Concierge.",
            sub: "Whether specifying mirrors for a private residence, riad, or hospitality project across Morocco, reach our concierge directly on WhatsApp or send us a project brief.",
            showroomTitle: "Showroom & Direct Desk",
            addressLabel: "Showroom",
            phoneLabel: "Phone & WhatsApp",
            emailLabel: "Email",
            hoursLabel: "Hours",
            waButton: "Chat Directly on WhatsApp",
            formEyebrow: "PROJECT & CLIENT ENQUIRY",
            formTitle: "Send us a message",
            name: "Full Name *",
            company: "Studio / Company",
            email: "Email *",
            phone: "Phone / WhatsApp *",
            city: "City (Casablanca, Marrakech, Rabat...)",
            subject: "Mirror Model or Subject",
            message: "Project details, dimensions, or questions *",
            submit: "Send Request",
            sending: "Sending...",
            sentToast: "Enquiry opened in WhatsApp Concierge",
          }
        : {
            eyebrow: `CONTACTER ${brand} MAROC`,
            title: "Showroom Casablanca & Conciergerie.",
            sub: "Pour un conseil sur mesure, un projet d'architecte ou une livraison partout au Maroc, notre équipe vous répond directement sur WhatsApp ou via le formulaire ci-dessous.",
            showroomTitle: "Coordonnées & Showroom",
            addressLabel: "Showroom",
            phoneLabel: "Téléphone & WhatsApp",
            emailLabel: "E-mail",
            hoursLabel: "Horaires",
            waButton: "Discuter sur WhatsApp",
            formEyebrow: "DEMANDE DE CONSEIL OU DEVIS",
            formTitle: "Écrivez-nous",
            name: "Nom complet *",
            company: "Cabinet / Société (optionnel)",
            email: "E-mail *",
            phone: "Téléphone / WhatsApp *",
            city: "Ville (Casablanca, Marrakech, Rabat...)",
            subject: "Modèle ou sujet",
            message: "Votre message, dimensions souhaitées ou détails du projet *",
            submit: "Envoyer la demande",
            sending: "Envoi...",
            sentToast: "Demande transmise à la conciergerie WhatsApp",
          };

  const directWaUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    locale === "ar"
      ? `مرحباً فريق ${brand}! أود الاستفسار عن مجموعتكم.`
      : locale === "en"
        ? `Hello ${brand} Concierge! I would like to enquire about your mirrors.`
        : `Bonjour l'équipe ${brand} ! Je souhaite avoir des informations sur vos miroirs LED.`
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/trade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          company: form.company || "Client Privé",
          email: form.email,
          phone: form.phone,
          projectType: form.subject || "Contact",
          notes: `${form.city} — ${form.message}`,
        }),
      });
    } catch {
      // Continue to WhatsApp
    }

    const msg = [
      `*Contact ${brand} Maroc*`,
      `Nom: ${form.name}`,
      form.company ? `Société: ${form.company}` : null,
      `Tél: ${form.phone}`,
      `Email: ${form.email}`,
      form.city ? `Ville: ${form.city}` : null,
      form.subject ? `Sujet: ${form.subject}` : null,
      `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(settings.whatsappNumber, msg), "_blank", "noopener,noreferrer");
    setSubmitting(false);
    showToast(copy.sentToast);
  };

  return (
    <div className="bg-white text-[#000202]">
      {/* Dark Header Stage */}
      <section className="bg-[#0c0a07] text-white py-20 sm:py-28 px-6 sm:px-14 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.3, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <span
              className="block text-[10px] uppercase tracking-[4px] mb-5"
              style={{ color: "rgba(210, 180, 120, 0.78)" }}
            >
              {copy.eyebrow}
            </span>
            <h1 className="font-editorial text-[clamp(38px,5vw,72px)] leading-[0.98] tracking-[-0.02em] mb-6">
              {copy.title}
            </h1>
            <p className="text-[16px] leading-[1.7] font-light text-white/65 max-w-[56ch]">
              {copy.sub}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Split: Casablanca Showroom Info + Claris-styled Contact Form */}
      <section className="py-[clamp(56px,7vw,104px)] px-[clamp(20px,4vw,56px)]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Showroom & Direct WhatsApp */}
          <div className="lg:col-span-5 bg-[#f4f3f0] p-8 sm:p-12 border border-[#e4e2dc] space-y-8">
            <div>
              <h2 className="font-editorial text-3xl text-[#000202] mb-6">
                {copy.showroomTitle}
              </h2>

              <div className="space-y-6 text-[14.5px]">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#7a5f3e] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#000202]/55 font-medium mb-1">
                      {copy.addressLabel}
                    </span>
                    <p className="text-[#000202] leading-relaxed">{settings.storeAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#7a5f3e] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#000202]/55 font-medium mb-1">
                      {copy.phoneLabel}
                    </span>
                    <a
                      href={`tel:${settings.contactPhone}`}
                      dir="ltr"
                      className="text-[#000202] font-medium hover:underline"
                    >
                      {settings.contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#7a5f3e] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#000202]/55 font-medium mb-1">
                      {copy.emailLabel}
                    </span>
                    <a
                      href={`mailto:${settings.contactEmail}`}
                      className="text-[#000202] hover:underline"
                    >
                      {settings.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#7a5f3e] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#000202]/55 font-medium mb-1">
                      {copy.hoursLabel}
                    </span>
                    <p className="text-[#000202]">{settings.supportHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 bg-[#000202] hover:bg-[#7A5F3E] text-white text-[11px] font-medium uppercase tracking-[0.16em] flex items-center justify-center gap-3 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{copy.waButton}</span>
            </a>
          </div>

          {/* Right Column: Claris Cream Enquiry Panel */}
          <div className="lg:col-span-7 bg-[#FBF7EE] p-8 sm:p-12 border border-[#e4e2dc]">
            <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#7A5F3E] mb-2">
              {copy.formEyebrow}
            </span>
            <h2 className="font-editorial text-[clamp(28px,3.2vw,42px)] text-[#000202] mb-8">
              {copy.formTitle}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A4F54]">
                    {copy.name}
                  </span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="px-4 py-3.5 bg-white border border-black/18 focus:border-[#7A5F3E] text-sm outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A4F54]">
                    {copy.company}
                  </span>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                    className="px-4 py-3.5 bg-white border border-black/18 focus:border-[#7A5F3E] text-sm outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A4F54]">
                    {copy.email}
                  </span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="px-4 py-3.5 bg-white border border-black/18 focus:border-[#7A5F3E] text-sm outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A4F54]">
                    {copy.phone}
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="+212 6 61 48 92 10"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className="px-4 py-3.5 bg-white border border-black/18 focus:border-[#7A5F3E] text-sm outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A4F54]">
                    {copy.city}
                  </span>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                    className="px-4 py-3.5 bg-white border border-black/18 focus:border-[#7A5F3E] text-sm outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A4F54]">
                    {copy.subject}
                  </span>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    className="px-4 py-3.5 bg-white border border-black/18 focus:border-[#7A5F3E] text-sm outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A4F54]">
                  {copy.message}
                </span>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="px-4 py-3.5 bg-white border border-black/18 focus:border-[#7A5F3E] text-sm outline-none resize-y"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 px-8 bg-[#000202] hover:bg-[#7A5F3E] text-white text-[12px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                {submitting ? copy.sending : copy.submit}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
