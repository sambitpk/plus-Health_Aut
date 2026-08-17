"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp, USER_CREDENTIALS } from "@/context/AppContext";
import {
  Lock,
  Mail,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  AlertCircle,
  Key,
} from "lucide-react";

export default function RootLoginPage() {
  const router = useRouter();
  const { loginWithCredentials } = useApp();
  const [email, setEmail] = useState("doctor@plusplus.com");
  const [password, setPassword] = useState("doc123");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const result = loginWithCredentials(email, password);

    if (result.success && result.redirectUrl) {
      router.push(result.redirectUrl);
    } else {
      setErrorMessage(
        result.error || "Invalid email or password. Please check user credentials."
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
      {/* Soft Ambient Background Highlights */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-slate-200/80 bg-white/80 backdrop-blur-xs relative z-10">
        <Link href="/" className="flex items-center space-x-3 group">
          <img src="/logo.png" alt="plus+" className="h-8 w-auto object-contain group-hover:scale-105 transition-transform" />
          <div className="border-l border-slate-200 pl-2.5">
            <span className="text-xs font-extrabold tracking-tight text-slate-900 block leading-none">HEALTH</span>
            <span className="text-[9px] text-teal-700 font-bold uppercase tracking-wider block mt-0.5">Autism Centre of Excellence</span>
          </div>
        </Link>

        <div className="flex items-center space-x-2 text-xs text-slate-500 font-medium">
          <ShieldCheck className="w-4 h-4 text-teal-600" />
          <span>NDHM & ABHA Compliant HMIS</span>
        </div>
      </header>

      {/* Main Centered Login Container */}
      <main className="max-w-md mx-auto px-6 py-10 w-full relative z-10 space-y-6 my-auto">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Multi-Disciplinary Portal Login</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Sign In to <span className="gradient-text">PLUS+ HEALTH</span>
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Enter your role credentials to land directly on your workstation
          </p>
        </div>

        {/* Error Message Alert */}
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center space-x-2 animate-shake">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Centered Login Card */}
        <div className="glass-card rounded-2xl p-6 md:p-8 border border-slate-200/90 bg-white shadow-xl space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">Account Credentials</h2>
            <p className="text-xs text-slate-500">Sign in with your assigned email & password</p>
          </div>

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
                  placeholder="e.g. doctor@plusplus.com"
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
                  placeholder="••••••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-opacity pt-3"
            >
              <span>Sign In to Workstation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Credential Auto-Fill Box for Testing */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-bold">
              <span className="flex items-center space-x-1">
                <Key className="w-3.5 h-3.5 text-teal-600" />
                <span>Quick Role Credentials</span>
              </span>
              <span className="text-[10px] text-slate-400">Click to Auto-Fill</span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              {[
                { role: "Doctor", email: "doctor@plusplus.com", pass: "doc123", color: "bg-teal-50 text-teal-800 border-teal-200" },
                { role: "Parent", email: "parent@plusplus.com", pass: "parent123", color: "bg-emerald-50 text-emerald-800 border-emerald-200" },
                { role: "Therapist", email: "therapist@plusplus.com", pass: "therapist123", color: "bg-sky-50 text-sky-800 border-sky-200" },
                { role: "ABA BCBA", email: "aba@plusplus.com", pass: "aba123", color: "bg-indigo-50 text-indigo-800 border-indigo-200" },
                { role: "Special Educator", email: "school@plusplus.com", pass: "school123", color: "bg-amber-50 text-amber-800 border-amber-200" },
                { role: "Admin", email: "admin@plusplus.com", pass: "admin123", color: "bg-purple-50 text-purple-800 border-purple-200" },
              ].map((chip) => (
                <button
                  key={chip.role}
                  type="button"
                  onClick={() => handleQuickCredentialFill(chip.email, chip.pass)}
                  className={`p-1.5 rounded-lg border font-medium text-left truncate transition-colors hover:shadow-2xs ${chip.color}`}
                >
                  <strong className="block font-bold">{chip.role}</strong>
                  <span className="opacity-80 block truncate">{chip.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-3 border-t border-slate-200/80 text-center text-xs text-slate-400 bg-white/50">
        PLUS+ HEALTH Autism Centre of Excellence © 2026 • Multidisciplinary EMR System
      </footer>
    </div>
  );
}
