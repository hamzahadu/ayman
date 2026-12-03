"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function TradeModal() {
  const { settings, tr, tradeModalOpen, setTradeModalOpen, showToast } = useStore();
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("Architecte d'Intérieur");
  const [projectNotes, setProjectNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/trade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, company, email, phone, role, projectNotes }),
      });
      if (res.ok) {
        setSubmitted(true);
        showToast(tr("toastTradeOk"));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {tradeModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setTradeModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg th-bg rounded-3xl overflow-hidden shadow-2xl border th-border"
          >
            <div className="px-7 py-6 th-footer flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] th-accent font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> {tr("tradeModalBadge")}
                </p>
                <h3 className="font-editorial text-3xl mt-1">
                  {tr("tradeModalTitle")} {settings.storeName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTradeModalOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-7">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#1F8E54] mx-auto" />
                  <h4 className="font-editorial text-3xl th-text">{tr("tradeReceivedTitle")}</h4>
                  <p className="text-sm th-text-muted leading-relaxed">{tr("tradeReceivedDesc")}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setTradeModalOpen(false);
                    }}
                    className="px-7 py-3 rounded-full th-btn text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
                  >
                    {tr("returnToStore")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-sm th-text-muted leading-relaxed">{tr("tradeFormDesc")}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={tr("fullNameLabel")}
                      className="px-4 py-3 rounded-xl th-surface border th-border th-text text-sm"
                    />
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Studio / Company *"
                      className="px-4 py-3 rounded-xl th-surface border th-border th-text text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={tr("emailPlaceholder")}
                      className="px-4 py-3 rounded-xl th-surface border th-border th-text text-sm"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+212 6 00 00 00 00"
                      className="px-4 py-3 rounded-xl th-surface border th-border th-text text-sm"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder={tr("notesLabel")}
                    className="w-full px-4 py-3 rounded-xl th-surface border th-border th-text text-sm resize-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-full th-btn text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
                  >
                    {submitting ? tr("sending") : tr("submitTrade")}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
