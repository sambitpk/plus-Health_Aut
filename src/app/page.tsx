"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import {
  Lock,
  Mail,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  AlertCircle,
  Key,
  Building2,
  CheckCircle2,
  ChevronRight,
  Activity,
} from "lucide-react";

export default function RootLoginPage() {
  const router = useRouter();
  const { loginWithCredentials, centres } = useApp();

  // Selected Tenant Centre (Default: Delhi Autism Centre)
  const [selectedCentreId, setSelectedCentreId] = useState("plus-delhi-autism");
  const [email, setEmail] = useState("doctor.delhi@plusplus.com");
  const [password, setPassword] = useState("doc123");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedCentre = centres.find((c) => c.id === selectedCentreId) || centres[0];

  const tenantRolesMap: Record<
    string,
    Array<{ roleName: string; email: string; pass: string; color: string }>
  > = {
    "plus-delhi-autism": [
      { roleName: "Delhi Neurologist / Doctor", email: "doctor.delhi@plusplus.com", pass: "doc123", color: "bg-purple-50 text-purple-900 border-purple-200" },
      { roleName: "Delhi Parent (Aarav's Mother)", email: "parent.delhi@plusplus.com", pass: "parent123", color: "bg-emerald-50 text-emerald-900 border-emerald-200" },
      { roleName: "Delhi SLP Therapist", email: "therapist.delhi@plusplus.com", pass: "therapist123", color: "bg-sky-50 text-sky-900 border-sky-200" },
    ],
    "apex-mumbai-rehab": [
      { roleName: "Mumbai Neuro-Physician", email: "doctor.mumbai@plusplus.com", pass: "doc123", color: "bg-amber-50 text-amber-900 border-amber-200" },
      { roleName: "Mumbai Parent (Kabir's Father)", email: "parent.mumbai@plusplus.com", pass: "parent123", color: "bg-emerald-50 text-emerald-900 border-emerald-200" },
      { roleName: "Mumbai CP Physiotherapist", email: "therapist.mumbai@plusplus.com", pass: "therapist123", color: "bg-sky-50 text-sky-900 border-sky-200" },
    ],
    "rainbow-bengaluru-rehab": [
      { roleName: "Bengaluru Child Specialist", email: "doctor.bengaluru@plusplus.com", pass: "doc123", color: "bg-indigo-50 text-indigo-900 border-indigo-200" },
      { roleName: "Bengaluru Parent (Vivaan's Mother)", email: "parent.bengaluru@plusplus.com", pass: "parent123", color: "bg-emerald-50 text-emerald-900 border-emerald-200" },
      { roleName: "Bengaluru Audiologist / SLP", email: "therapist.bengaluru@plusplus.com", pass: "therapist123", color: "bg-sky-50 text-sky-900 border-sky-200" },
    ],
  };

  const handleCentreSelect = (cId: string) => {
    setSelectedCentreId(cId);
    setErrorMessage(null);
    const firstCred = tenantRolesMap[cId]?.[0];
    if (firstCred) {
      setEmail(firstCred.email);
      setPassword(firstCred.pass);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const result = loginWithCredentials(email, password);

    if (result.success && result.redirectUrl) {
      router.push(result.redirectUrl);
    } else {
      setErrorMessage(
        result.error || "Invalid email or password for the selected Rehab Centre."
      );
    }
  };

  const handleQuickCredentialFill = (fillEmail: string, fillPass: string) => {
    setEmail(fillEmail);
    setPassword(fillPass);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between font-sans relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-slate-200/80 bg-white/80 backdrop-blur-xs relative z-10">
        <Link href="/" className="flex items-center space-x-3 group">
          <img src="/logo.png" alt="plus+" className="h-8 w-auto object-contain group-hover:scale-105 transition-transform" />
          <div className="border-l border-slate-200 pl-2.5">
            <span className="text-xs font-extrabold tracking-tight text-slate-900 block leading-none">HEALTH</span>
            <span className="text-[9px] text-teal-700 font-bold uppercase tracking-wider block mt-0.5">Multi-Tenant Rehabilitation Platform</span>
          </div>
        </Link>

        <div className="flex items-center space-x-2 text-xs text-slate-500 font-medium">
          <ShieldCheck className="w-4 h-4 text-teal-600" />
          <span>NDHM & ABHA Compliant HMIS</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 py-8 w-full relative z-10 space-y-6 my-auto">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
            <Building2 className="w-3.5 h-3.5 text-teal-600" />
            <span>Pre-Login Tenant Centre Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Select Your <span className="gradient-text">Rehabilitation Centre</span>
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Choose your facility tenant to load pre-allocated credentials, patient rosters, and financial ledgers
          </p>
        </div>

        {/* STEP 1: Select Rehab Centre Tenant Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {centres.map((c) => {
            const isSelected = c.id === selectedCentreId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleCentreSelect(c.id)}
                className={`p-5 rounded-2xl border text-left transition-all space-y-3 relative flex flex-col justify-between ${
                  isSelected
                    ? "bg-white border-teal-500 shadow-lg ring-2 ring-teal-400/30"
                    : "bg-white/70 border-slate-200 hover:border-slate-300 hover:bg-white"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 text-teal-600">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                )}

                <div className="space-y-2">
                  <span
                    className={`text-[9px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider border ${
                      c.type === "dedicated_autism"
                        ? "bg-purple-100 text-purple-900 border-purple-200"
                        : "bg-amber-100 text-amber-900 border-amber-200"
                    }`}
                  >
                    {c.typeLabel}
                  </span>

                  <h3 className="text-sm font-extrabold text-slate-900 leading-snug">{c.name}</h3>
                  <p className="text-xs text-slate-500">{c.city} Hub • {c.subscriptionTier}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 text-[10px] text-teal-700 font-bold flex items-center justify-between">
                  <span>Selected Tenant Context</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* STEP 2: Login Form with Selected Tenant Persona Credentials */}
        <div className="max-w-md mx-auto glass-card rounded-2xl p-6 border border-slate-200/90 bg-white shadow-xl space-y-5">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Sign In to Workstation</h2>
              <p className="text-xs text-slate-500">Tenant: <strong className="text-teal-800">{selectedCentre.name}</strong></p>
            </div>
            <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-mono font-bold text-slate-600 border border-slate-200">
              {selectedCentre.city}
            </span>
          </div>

          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center space-x-2 animate-shake">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
            <div>
              <label className="text-slate-700 font-bold block mb-1">Email / Username</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-3 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-3 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
            >
              <span>Launch {selectedCentre.city} Workstation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Tenant-Specific Persona Credentials Auto-Fill Box */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-bold">
              <span className="flex items-center space-x-1">
                <Key className="w-3.5 h-3.5 text-teal-600" />
                <span>{selectedCentre.city} Tenant Credentials</span>
              </span>
              <span className="text-[10px] text-slate-400">Click to Auto-Fill</span>
            </div>

            <div className="space-y-1.5 text-[10px]">
              {(tenantRolesMap[selectedCentreId] || []).map((chip) => (
                <button
                  key={chip.email}
                  type="button"
                  onClick={() => handleQuickCredentialFill(chip.email, chip.pass)}
                  className={`w-full p-2 rounded-xl border font-medium text-left transition-colors flex items-center justify-between ${chip.color}`}
                >
                  <div>
                    <strong className="block font-bold text-slate-900">{chip.roleName}</strong>
                    <span className="opacity-80 block font-mono text-[9.5px]">{chip.email} • {chip.pass}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-3 border-t border-slate-200/80 text-center text-xs text-slate-400 bg-white/50">
        PLUS+ HEALTH Multi-Tenant Rehabilitation Platform © 2026 • NDHM & ABHA Compliant HMIS
      </footer>
    </div>
  );
}
