"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, ShieldCheck, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("ayman@noor.ma");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Identifiants incorrects");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Erreur réseau lors de la connexion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#161412] text-[#FAF8F5] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,#CFAF77,transparent_50%)] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A79F95] hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Retour à la Boutique</span>
        </Link>

        <div className="bg-[#FAF8F5] text-[#161412] rounded-3xl p-8 sm:p-10 shadow-2xl border border-[#E7E1D8]">
          <div className="text-center mb-8">
            <span className="font-editorial text-4xl font-semibold tracking-[0.28em] text-[#161412]">
              NOOR
            </span>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B68D4C] font-semibold mt-2 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Espace Propriétaire · Ayman
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6E6860] font-semibold mb-1.5">
                E-mail Administrateur
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8E867C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#E7E1D8] text-sm focus:outline-none focus:border-[#B68D4C]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6E6860] font-semibold mb-1.5">
                Mot de Passe
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8E867C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Entrez votre mot de passe"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#E7E1D8] text-sm focus:outline-none focus:border-[#B68D4C]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-full bg-[#161412] hover:bg-[#2C2722] text-white text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 mt-2"
            >
              <span>{loading ? "Connexion..." : "Accéder au Panneau Admin"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#E7E1D8] text-center">
            <p className="text-[11px] text-[#6E6860]">
              Accès par défaut (Ayman) :{" "}
              <button
                type="button"
                onClick={() => {
                  setEmail("ayman@epic.ma");
                  setPassword("epic2026");
                }}
                className="font-mono font-semibold text-[#161412] underline underline-offset-4 hover:text-[#B68D4C] cursor-pointer"
              >
                ayman@epic.ma / epic2026
              </button>
            </p>
            <p className="text-[10px] text-[#8E867C] mt-1">
              Modifiable à tout moment dans Paramètres du Site.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
