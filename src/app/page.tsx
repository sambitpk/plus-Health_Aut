"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import {
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Building2,
  Users,
  Lock,
  Mail,
  Heart,
  Cloud,
  Brain,
  CheckCircle2,
  Play,
  Calendar,
  LineChart,
  FileText,
  UserCheck,
  Check,
  ChevronDown,
  ChevronRight,
  Puzzle,
  TrendingUp,
} from "lucide-react";

export default function SaaSLandingPage() {
  const router = useRouter();
  const { loginWithCredentials, centres } = useApp();

  const [showDemoModal, setShowDemoModal] = useState(false);
  const [demoRequested, setDemoRequested] = useState(false);

  // Super Admin Login Modal State
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminEmail, setAdminEmail] = useState("admin@plusplus.com");
  const [adminPassword, setAdminPassword] = useState("admin123");
  const [adminError, setAdminError] = useState<string | null>(null);

  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError(null);
    const result = loginWithCredentials(adminEmail, adminPassword);
    if (result.success && result.redirectUrl) {
      router.push(result.redirectUrl);
    } else {
      setAdminError(result.error || "Invalid Super-Admin credentials.");
    }
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoRequested(true);
    setTimeout(() => {
      setDemoRequested(false);
      setShowDemoModal(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans relative overflow-x-hidden">
      {/* Soft Ambient Background Highlights */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header matching prototype */}
      <header className="h-16 border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow-2xs">
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center space-x-2.5 group">
          <img src="/logo.png" alt="plus+" className="h-8 w-auto object-contain group-hover:scale-105 transition-transform" />
          <div className="border-l border-slate-200 pl-2">
            <span className="text-xs font-extrabold tracking-tight text-slate-900 block leading-none">HEALTH</span>
            <span className="text-[9px] text-teal-700 font-bold uppercase tracking-wider block mt-0.5">Multi-Tenant Rehabilitation Platform</span>
          </div>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-6 text-xs font-medium text-slate-600">
          <div className="flex items-center space-x-1 cursor-pointer hover:text-teal-600 transition-colors font-semibold">
            <span>Platform</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
          </div>
          <div className="flex items-center space-x-1 cursor-pointer hover:text-teal-600 transition-colors font-semibold">
            <span>Solutions</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
          </div>
          <div className="flex items-center space-x-1 cursor-pointer hover:text-teal-600 transition-colors font-semibold">
            <span>Resources</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
          </div>
          <a href="#features" className="hover:text-teal-600 transition-colors">About Us</a>
          <a href="#pricing" className="hover:text-teal-600 transition-colors">Pricing</a>
          <a href="#contact" className="hover:text-teal-600 transition-colors">Contact</a>
        </nav>

        {/* Right: Compliance Badge & Demo Button */}
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>NDHM & ABHA Compliant HMIS</span>
          </div>

          <button
            onClick={() => setShowAdminModal(true)}
            className="hidden md:block text-xs font-bold text-slate-600 hover:text-purple-700 transition-colors px-2 py-1"
          >
            Super Admin Login
          </button>

          <button
            onClick={() => setShowDemoModal(true)}
            className="px-4 py-2 rounded-xl gradient-brand-btn text-white font-bold text-xs shadow-xs hover:opacity-95 transition-opacity"
          >
            Request a Demo
          </button>
        </div>
      </header>

      {/* Main Landing Page Content */}
      <main className="flex-1 space-y-16 pb-16">
        {/* HERO SECTION matching prototype */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Hero Column: Headline & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-xs font-extrabold uppercase tracking-wider">
              <Heart className="w-3.5 h-3.5 text-purple-600 fill-purple-600" />
              <span>AUTISM CARE. BETTER TOGETHER.</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Empowering Autism <br />
              <span className="gradient-text">Rehab Centres.</span> <br />
              Enriching Lives.
            </h1>

            {/* Body Text */}
            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-xl">
              PLUS+ Health is a modern, compliant platform designed exclusively for autism rehabilitation centres to simplify operations, track progress, and deliver personalized care that helps every child thrive.
            </p>

            {/* 4 Feature Badges */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-bold text-slate-700">
              <div className="flex items-center space-x-2 p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                <Users className="w-4 h-4 text-purple-600 shrink-0" />
                <span>Multi-Tenant <span className="text-slate-400 font-normal block text-[10px]">Isolated & Secure</span></span>
              </div>
              <div className="flex items-center space-x-2 p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                <span>NDHM & ABHA <span className="text-slate-400 font-normal block text-[10px]">Compliant</span></span>
              </div>
              <div className="flex items-center space-x-2 p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                <Cloud className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Cloud Native <span className="text-slate-400 font-normal block text-[10px]">Scalable & Reliable</span></span>
              </div>
              <div className="flex items-center space-x-2 p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                <Brain className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Intelligent Insights <span className="text-slate-400 font-normal block text-[10px]">for Better Outcomes</span></span>
              </div>
            </div>

            {/* CTA Buttons matching prototype */}
            <div className="flex items-center space-x-4 pt-4">
              <button
                onClick={() => router.push("/select-centre")}
                className="px-6 py-3.5 rounded-xl gradient-brand-btn text-white font-extrabold text-sm flex items-center space-x-2 shadow-md hover:opacity-95 transition-all group"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setShowDemoModal(true)}
                className="px-5 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold text-sm flex items-center space-x-2 hover:bg-slate-50 transition-colors shadow-2xs"
              >
                <Play className="w-4 h-4 text-teal-600 fill-teal-600" />
                <span>See How It Works</span>
              </button>
            </div>
          </div>

          {/* Right Hero Column: Stylized App Mockup Preview matching prototype */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Desktop Dashboard Mockup Card */}
              <div className="glass-card rounded-2xl p-4 sm:p-5 border border-slate-200/90 bg-white shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center space-x-2">
                    <img src="/logo.png" alt="plus+" className="h-5 w-auto" />
                    <span className="font-bold text-slate-800 text-xs">Overview</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-slate-100 px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-700 border border-slate-200">
                    <Building2 className="w-3 h-3 text-teal-600" />
                    <span>Sunshine Autism Centre ▾</span>
                  </div>
                </div>

                {/* 4 Stat Cards */}
                <div className="grid grid-cols-4 gap-2 text-left">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <span className="text-[9px] text-slate-500 font-semibold block">Children Enrolled</span>
                    <span className="text-sm font-extrabold text-slate-900">128</span>
                    <span className="text-[8px] text-emerald-600 font-bold block">↑ 12% this month</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <span className="text-[9px] text-slate-500 font-semibold block">Active Therapies</span>
                    <span className="text-sm font-extrabold text-slate-900">356</span>
                    <span className="text-[8px] text-emerald-600 font-bold block">↑ 18% this month</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <span className="text-[9px] text-slate-500 font-semibold block">Sessions Done</span>
                    <span className="text-sm font-extrabold text-slate-900">842</span>
                    <span className="text-[8px] text-emerald-600 font-bold block">↑ 15% this month</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <span className="text-[9px] text-slate-500 font-semibold block">Attendance</span>
                    <span className="text-sm font-extrabold text-slate-900">92%</span>
                    <span className="text-[8px] text-emerald-600 font-bold block">↑ 8% this month</span>
                  </div>
                </div>

                {/* Mock Chart & Recent Children list */}
                <div className="grid grid-cols-12 gap-3 pt-1">
                  <div className="col-span-8 p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <span className="text-[10px] font-bold text-slate-700 block">Progress Overview</span>
                    <div className="h-24 bg-gradient-to-t from-teal-500/10 to-teal-500/30 rounded-lg flex items-end justify-between p-2 space-x-1">
                      <div className="w-full bg-teal-500/40 rounded-t h-40%" />
                      <div className="w-full bg-teal-500/60 rounded-t h-65%" />
                      <div className="w-full bg-teal-500/80 rounded-t h-80%" />
                      <div className="w-full bg-teal-600 rounded-t h-90%" />
                    </div>
                  </div>

                  <div className="col-span-4 p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <span className="text-[10px] font-bold text-slate-700 block">Recent Children</span>
                    <div className="space-y-1.5 text-[9px]">
                      <div className="flex items-center justify-between font-bold text-slate-800">
                        <span>Aarav Mehta</span>
                        <span className="text-emerald-600 font-semibold">Improving</span>
                      </div>
                      <div className="flex items-center justify-between font-bold text-slate-800">
                        <span>Vihaan Kapoor</span>
                        <span className="text-amber-600 font-semibold">Stable</span>
                      </div>
                      <div className="flex items-center justify-between font-bold text-slate-800">
                        <span>Myra Iyer</span>
                        <span className="text-rose-600 font-semibold">Needs Attn</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlay Mobile Screen Mockup matching prototype */}
              <div className="absolute -bottom-6 -left-6 w-48 sm:w-56 glass-card rounded-3xl p-3 border border-slate-300 bg-white shadow-2xl hidden sm:block">
                <div className="space-y-2 text-[10px]">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-1">
                    <span className="font-extrabold text-slate-900 text-[11px]">Hello, Therapist 👋</span>
                    <span className="text-[8px] text-slate-400">May 16, 2025</span>
                  </div>
                  <div className="p-2 rounded-xl bg-teal-50 border border-teal-200">
                    <span className="font-bold text-teal-900 block">Aarav Mehta</span>
                    <span className="text-[9px] text-teal-700">09:00 AM • Occupational Therapy</span>
                  </div>
                  <div className="p-2 rounded-xl bg-purple-50 border border-purple-200">
                    <span className="font-bold text-purple-900 block">Myra Iyer</span>
                    <span className="text-[9px] text-purple-700">10:00 AM • Speech Therapy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Built for Autism Rehab matching prototype */}
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 pt-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Built for <span className="gradient-text">Autism Rehab.</span> Designed for Impact.
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Purpose-built clinical and operational workflows to empower therapists, doctors, and parents.
            </p>
          </div>

          {/* 4 Feature Cards matching prototype */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-3 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <Puzzle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Child-Centric Care</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Maintain detailed profiles, goals, assessments, and IEPs for every child in one place.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-3 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Therapy & Session Management</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Plan, schedule, and track therapies across multiple disciplines seamlessly.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-3 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Progress Tracking & Insights</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Monitor milestones, track outcomes, and make data-driven decisions with ease.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-3 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">Family Engagement</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Keep families informed and involved through secure updates and real-time communication.
              </p>
            </div>
          </div>

          {/* Bottom Callout Banner matching prototype */}
          <div className="rounded-3xl p-8 bg-gradient-to-r from-teal-50 via-purple-50 to-slate-50 border border-slate-200/90 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-xl font-extrabold text-slate-900">
                Together, we can create better tomorrows.
              </h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Join hundreds of autism rehab centres using PLUS+ Health to deliver exceptional care and transform lives.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <button
                onClick={() => router.push("/select-centre")}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl gradient-brand-btn text-white font-extrabold text-xs flex items-center justify-center space-x-2 shadow-md hover:opacity-95 transition-opacity"
              >
                <span>Get Started Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-[10px] text-slate-500 font-bold flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                <span>Secure. Compliant. Trusted.</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer matching prototype */}
      <footer className="border-t border-slate-200 px-6 py-6 bg-white text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <img src="/logo.png" alt="plus+" className="h-6 w-auto" />
          <span className="font-bold text-slate-800">PLUS+ HEALTH Autism & Rehabilitation Platform © 2026</span>
        </div>
        <div className="flex items-center space-x-6 text-[11px] text-slate-600 font-medium">
          <a href="#" className="hover:text-teal-600">Privacy Policy</a>
          <a href="#" className="hover:text-teal-600">Terms of Service</a>
          <a href="#" className="hover:text-teal-600">NDHM Standards</a>
        </div>
      </footer>

      {/* Super Admin Login Modal */}
      {showAdminModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-sm w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Building2 className="w-5 h-5 text-purple-600" />
                <h3 className="text-sm font-bold text-slate-900">SaaS Super Admin Access</h3>
              </div>
              <button onClick={() => setShowAdminModal(false)} className="text-slate-400 font-bold text-xs">✕</button>
            </div>

            {adminError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold">
                {adminError}
              </div>
            )}

            <form onSubmit={handleAdminLoginSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Super Admin Email</label>
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                  required
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Password</label>
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-purple-700 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:bg-purple-800 transition-colors"
              >
                <Lock className="w-4 h-4" />
                <span>Launch SaaS Admin Directory</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Demo Request Modal */}
      {showDemoModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-sm w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">Request Platform Demo</h3>
              <button onClick={() => setShowDemoModal(false)} className="text-slate-400 font-bold text-xs">✕</button>
            </div>

            {demoRequested ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold text-center space-y-1">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                <p>Demo Request Submitted!</p>
                <p className="text-[10px] text-slate-500 font-normal">Our sales engineering team will reach out within 2 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Rehab Centre Name</label>
                  <input type="text" placeholder="e.g. Hope Autism Hospital" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium" required />
                </div>
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Contact Email</label>
                  <input type="email" placeholder="contact@hospital.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium" required />
                </div>
                <button type="submit" className="w-full py-3 rounded-xl gradient-brand-btn text-white font-bold text-xs">
                  Submit Demo Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
