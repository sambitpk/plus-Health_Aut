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
  Search,
  Users,
  MapPin,
  SlidersHorizontal,
  ChevronDown,
  Menu,
  Puzzle,
  Brain,
  Heart,
  Baby,
  Activity,
  Eye,
  EyeOff,
  Sun,
  Cross,
  Plus,
} from "lucide-react";

export interface ExtendedFacility {
  id: string;
  name: string;
  type: "dedicated_autism" | "multi_discipline_rehab";
  typeLabel: string;
  subscriptionTier: string;
  city: string;
  patientCount: number;
  iconType: "puzzle" | "brain" | "users" | "child" | "heart";
  iconBg: string;
  iconColor: string;
  badgeBg: string;
  badgeColor: string;
  enabledModules: string[];
  moreModulesCount?: number;
}

export default function SelectCentrePage() {
  const router = useRouter();
  const { loginWithCredentials } = useApp();

  const facilities: ExtendedFacility[] = [
    {
      id: "plus-delhi-autism",
      name: "PLUS+ Autism Centre of Excellence",
      type: "dedicated_autism",
      typeLabel: "DEDICATED AUTISM CENTRE",
      subscriptionTier: "Enterprise Hospital",
      city: "New Delhi",
      patientCount: 142,
      iconType: "puzzle",
      iconBg: "bg-[#F3E8FF]",
      iconColor: "text-purple-600",
      badgeBg: "bg-[#F3E8FF]",
      badgeColor: "text-purple-700 border-purple-200",
      enabledModules: ["autism_emr", "aba_logger", "bchat_screening", "school_iep"],
      moreModulesCount: 2,
    },
    {
      id: "apex-mumbai-rehab",
      name: "Apex Integrated Neuro & Child Rehab Hospital",
      type: "multi_discipline_rehab",
      typeLabel: "MULTI-DISCIPLINE REHAB",
      subscriptionTier: "Enterprise Hospital",
      city: "Mumbai",
      patientCount: 310,
      iconType: "brain",
      iconBg: "bg-teal-50",
      iconColor: "text-teal-600",
      badgeBg: "bg-amber-100/80",
      badgeColor: "text-amber-800 border-amber-200",
      enabledModules: ["autism_emr", "aba_logger", "physiotherapy_cp", "adhd_tracker"],
      moreModulesCount: 1,
    },
    {
      id: "rainbow-bengaluru-rehab",
      name: "Rainbow Developmental & Adult Rehab Clinic",
      type: "multi_discipline_rehab",
      typeLabel: "MULTI-DISCIPLINE REHAB",
      subscriptionTier: "Growth SaaS",
      city: "Bengaluru",
      patientCount: 195,
      iconType: "users",
      iconBg: "bg-sky-50",
      iconColor: "text-sky-600",
      badgeBg: "bg-amber-100/80",
      badgeColor: "text-amber-800 border-amber-200",
      enabledModules: ["autism_emr", "physiotherapy_cp", "speech_audiology", "sensory_ot"],
    },
    {
      id: "sunrise-hyderabad-rehab",
      name: "Sunrise Pediatric Neuro & Speech Institute",
      type: "multi_discipline_rehab",
      typeLabel: "MULTI-DISCIPLINE REHAB",
      subscriptionTier: "Enterprise Hospital",
      city: "Hyderabad",
      patientCount: 240,
      iconType: "child",
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      badgeBg: "bg-amber-100/80",
      badgeColor: "text-amber-800 border-amber-200",
      enabledModules: ["autism_emr", "physiotherapy_cp", "speech_audiology", "pharmacy"],
    },
    {
      id: "apollo-chennai-autism",
      name: "Apollo Child Development & Autism Hub",
      type: "dedicated_autism",
      typeLabel: "DEDICATED AUTISM CENTRE",
      subscriptionTier: "Dedicated Autism Centre",
      city: "Chennai",
      patientCount: 180,
      iconType: "heart",
      iconBg: "bg-rose-50",
      iconColor: "text-rose-500",
      badgeBg: "bg-[#F3E8FF]",
      badgeColor: "text-purple-700 border-purple-200",
      enabledModules: ["autism_emr", "aba_logger", "early_intervention", "school_iep"],
    },
  ];

  const [selectedCentreId, setSelectedCentreId] = useState("plus-delhi-autism");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<"All" | "dedicated_autism" | "multi_discipline_rehab">("All");

  const [email, setEmail] = useState("doctor.delhi@plusplus.com");
  const [password, setPassword] = useState("doc123");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedCentre = facilities.find((c) => c.id === selectedCentreId) || facilities[0];

  const filteredFacilities = facilities.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedTypeFilter === "All" || c.type === selectedTypeFilter;
    return matchesSearch && matchesType;
  });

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

  const handleCentreSelect = (c: ExtendedFacility) => {
    setSelectedCentreId(c.id);
    setErrorMessage(null);
    const roles = tenantRolesMap[c.id];
    if (roles && roles.length > 0) {
      setEmail(roles[0].email);
      setPassword(roles[0].pass);
    } else {
      setEmail(`doctor.${c.city.toLowerCase().replace(/\s+/g, "")}@plusplus.com`);
      setPassword("doc123");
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

  const renderFacilityIcon = (iconType: ExtendedFacility["iconType"]) => {
    switch (iconType) {
      case "puzzle":
        return <Puzzle className="w-5 h-5" />;
      case "brain":
        return <Brain className="w-5 h-5" />;
      case "users":
        return <Users className="w-5 h-5" />;
      case "child":
        return <Baby className="w-5 h-5" />;
      case "heart":
        return <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />;
      default:
        return <Building2 className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans relative overflow-x-hidden">
      {/* Top Header matching prototype */}
      <header className="h-16 border-b border-slate-200/80 px-6 flex items-center justify-between bg-white sticky top-0 z-40 shadow-2xs">
        <div className="flex items-center space-x-3">
          <button className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors">
            <Menu className="w-5 h-5" />
          </button>
          <Link href="/" className="flex items-center space-x-2.5 group">
            <img src="/logo.png" alt="plus+" className="h-8 w-auto object-contain group-hover:scale-105 transition-transform" />
            <div className="border-l border-slate-200 pl-2.5">
              <span className="text-xs font-extrabold tracking-tight text-slate-900 block leading-none">HEALTH</span>
              <span className="text-[9px] text-teal-700 font-bold uppercase tracking-wider block mt-0.5">Enterprise Multi-Tenant Directory</span>
            </div>
          </Link>
        </div>

        <div className="flex items-center space-x-3">
          {/* NDHM & ABHA Verified Badge matching prototype */}
          <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>NDHM & ABHA HMIS Verified Directory</span>
          </div>

          {/* Theme Toggle Sun Button matching prototype */}
          <button className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center border border-slate-200 transition-colors">
            <Sun className="w-4 h-4" />
          </button>

          {/* Profile Avatar Badge matching prototype */}
          <div className="flex items-center space-x-1 bg-purple-50 hover:bg-purple-100 px-2.5 py-1 rounded-full text-xs font-bold text-purple-900 cursor-pointer border border-purple-200 transition-colors">
            <div className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center text-[10px] font-bold">
              DG
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-purple-600" />
          </div>
        </div>
      </header>

      {/* Main Split-Screen Container matching prototype */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* LEFT COLUMN (60% / 7 cols): Rehabilitation Facility Directory */}
        <div className="lg:col-span-7 space-y-5">
          {/* Header Banner & Hospital Graphic matching prototype */}
          <div className="flex items-start justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-purple-100 border border-purple-200 text-purple-800 text-[10px] font-extrabold uppercase tracking-wider">
                <Building2 className="w-3 h-3 text-purple-600" />
                <span>SELECT FACILITY CONTEXT</span>
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Rehabilitation Facility Directory
              </h1>
              <p className="text-xs text-slate-500 font-medium max-w-lg leading-relaxed">
                Search and select your healthcare facility to load pre-allocated credentials, patient rosters & financial ledgers.
              </p>
            </div>

            {/* Stylized Medical Hospital Graphic matching prototype */}
            <div className="hidden sm:flex items-center justify-center w-20 h-20 rounded-3xl bg-teal-50 border border-teal-200 relative shrink-0 shadow-2xs">
              <div className="w-10 h-10 rounded-full bg-[#00A896] text-white flex items-center justify-center shadow-md">
                <Plus className="w-6 h-6 stroke-[3]" />
              </div>
            </div>
          </div>

          {/* Search Input Bar with Filter Sliders Icon Button matching prototype */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by facility name, city, or HMIS code..."
              className="w-full bg-white border border-slate-200/90 rounded-2xl py-3 pl-10 pr-12 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#00A896] shadow-2xs"
            />
            <button className="absolute right-2.5 top-2.5 p-1.5 rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors border border-slate-200">
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>

          {/* FILTER BY Pill Bar matching prototype */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">FILTER BY:</span>
            {[
              { id: "All", label: "All Facility Types" },
              { id: "dedicated_autism", label: "Autism Only" },
              { id: "multi_discipline_rehab", label: "Multi-Discipline" },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setSelectedTypeFilter(pill.id as any)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                  selectedTypeFilter === pill.id
                    ? "bg-[#00A896] text-white border-[#00A896] shadow-2xs"
                    : "bg-white text-slate-600 hover:bg-slate-50 border-slate-200"
                }`}
              >
                {pill.label}
              </button>
            ))}
            <button className="px-3.5 py-1.5 rounded-full text-[11px] font-bold bg-white text-slate-600 border border-slate-200 flex items-center space-x-1">
              <span>More Filters</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>
          </div>

          {/* Result Count Line matching prototype */}
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 pt-1">
            <span>8 facilities found</span>
            <span className="text-[10px] text-slate-400 font-normal">Click on a facility to <strong className="text-[#00A896]">select context</strong></span>
          </div>

          {/* High-Density Facility Cards matching prototype */}
          <div className="space-y-3">
            {filteredFacilities.map((c) => {
              const isSelected = c.id === selectedCentreId;
              return (
                <div
                  key={c.id}
                  onClick={() => handleCentreSelect(c)}
                  className={`p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all space-y-3 relative ${
                    isSelected
                      ? "bg-white border-[#00A896] shadow-md ring-2 ring-[#00A896]/20"
                      : "bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-2xs"
                  }`}
                >
                  {/* Selected Teal Checkmark Badge matching prototype */}
                  {isSelected && (
                    <div className="absolute top-4 right-4 text-[#00A896]">
                      <CheckCircle2 className="w-5 h-5 fill-[#00A896] text-white" />
                    </div>
                  )}

                  <div className="flex items-start space-x-3.5 pr-8">
                    {/* Circular Icon Container matching prototype */}
                    <div className={`w-11 h-11 rounded-full ${c.iconBg} ${c.iconColor} flex items-center justify-center shrink-0 shadow-2xs`}>
                      {renderFacilityIcon(c.iconType)}
                    </div>

                    <div className="space-y-1 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-extrabold text-slate-900 leading-snug">{c.name}</h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span>{c.city}</span>
                        <span>•</span>
                        <span>{c.subscriptionTier}</span>
                        <span>•</span>
                        <span className="font-extrabold text-[#00A896] flex items-center space-x-1">
                          <Users className="w-3.5 h-3.5" />
                          <span>{c.patientCount} Patients</span>
                        </span>
                      </div>
                    </div>

                    {/* Facility Type Badge matching prototype */}
                    <span className={`text-[9.5px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider border shrink-0 hidden sm:inline-block ${c.badgeBg} ${c.badgeColor}`}>
                      {c.typeLabel}
                    </span>
                  </div>

                  {/* Module Chips & Action Line matching prototype */}
                  <div className="flex items-center justify-between text-[10px] pt-2 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5">
                      {c.enabledModules.map((m) => (
                        <span key={m} className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 font-mono text-[9.5px] border border-slate-200/60">
                          {m}
                        </span>
                      ))}
                      {c.moreModulesCount && (
                        <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-500 font-mono text-[9.5px]">
                          +{c.moreModulesCount} more
                        </span>
                      )}
                    </div>

                    <span className="text-[#00A896] font-extrabold flex items-center space-x-0.5 text-xs">
                      <span>Select Facility</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Controls matching prototype (< 1 2 3 ... 8 >) */}
          <div className="flex items-center justify-center space-x-2 pt-4 text-xs font-bold">
            <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-500 flex items-center justify-center hover:bg-slate-50">‹</button>
            <button className="w-8 h-8 rounded-lg bg-[#00A896] text-white flex items-center justify-center">1</button>
            <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-50">2</button>
            <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-50">3</button>
            <span className="text-slate-400 font-normal px-1">...</span>
            <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-50">8</button>
            <button className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-500 flex items-center justify-center hover:bg-slate-50">›</button>
          </div>
        </div>

        {/* RIGHT COLUMN (40% / 5 cols): Workstation Login Card matching prototype */}
        <div className="lg:col-span-5 sticky top-20">
          <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white shadow-xl space-y-5">
            {/* Active Tenant Context Header matching prototype */}
            <div className="flex items-center space-x-2 text-[#00A896] font-bold text-xs">
              <CheckCircle2 className="w-4 h-4" />
              <span>Active Tenant Context</span>
            </div>

            {/* Selected Clinic Box matching prototype */}
            <div className="p-3.5 rounded-2xl bg-purple-50/50 border border-purple-200/80 flex items-start space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                <Puzzle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-slate-900">{selectedCentre.name}</h3>
                <div className="flex items-center space-x-2 text-[10px]">
                  <span className="font-extrabold text-purple-700 uppercase tracking-wider">{selectedCentre.typeLabel}</span>
                </div>
                <p className="text-[11px] text-slate-500">{selectedCentre.city} • {selectedCentre.typeLabel}</p>
              </div>
            </div>

            <div className="border-b border-slate-100 pb-2">
              <h2 className="text-base font-extrabold text-slate-900">Sign in to Workstation</h2>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Facility Email / Username</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-3 text-slate-900 font-medium focus:outline-none focus:border-[#00A896]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-9 text-slate-900 font-medium focus:outline-none focus:border-[#00A896]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00A896] to-blue-600 text-white font-extrabold text-xs flex items-center justify-center space-x-2 shadow-md hover:opacity-95 transition-opacity"
              >
                <span>Launch {selectedCentre.city} Workstation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Role Credentials Auto-Fill Box matching prototype */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-bold">
                <span className="flex items-center space-x-1 text-slate-700">
                  <Key className="w-3.5 h-3.5 text-[#00A896]" />
                  <span>{selectedCentre.city} Role Credentials</span>
                </span>
                <span className="text-[10px] text-purple-600 font-bold flex items-center space-x-1 cursor-pointer">
                  <Sparkles className="w-3 h-3" />
                  <span>Auto-Fill</span>
                </span>
              </div>

              <div className="space-y-2 text-[10px]">
                {(tenantRolesMap[selectedCentreId] || [
                  { roleName: `${selectedCentre.city} Attending Doctor`, email: `doctor.${selectedCentre.city.toLowerCase().replace(/\s+/g, "")}@plusplus.com`, pass: "doc123", color: "bg-purple-50 text-purple-900 border-purple-200" },
                  { roleName: `${selectedCentre.city} Registered Parent`, email: `parent.${selectedCentre.city.toLowerCase().replace(/\s+/g, "")}@plusplus.com`, pass: "parent123", color: "bg-emerald-50 text-emerald-900 border-emerald-200" },
                  { roleName: `${selectedCentre.city} Specialist Therapist`, email: `therapist.${selectedCentre.city.toLowerCase().replace(/\s+/g, "")}@plusplus.com`, pass: "therapist123", color: "bg-sky-50 text-sky-900 border-sky-200" },
                ]).map((chip) => (
                  <button
                    key={chip.email}
                    type="button"
                    onClick={() => handleQuickCredentialFill(chip.email, chip.pass)}
                    className={`w-full p-2.5 rounded-xl border font-medium text-left transition-colors flex items-center justify-between hover:shadow-2xs ${chip.color}`}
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

            {/* Security Footer Box matching prototype */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[10px] text-slate-500 space-y-1 flex items-start space-x-2">
              <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold text-slate-700 block">Secure. Compliant. Verified.</strong>
                <p>NDHM, ABHA & HIPAA ready with enterprise-grade security.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer matching prototype */}
      <footer className="px-6 py-4 border-t border-slate-200/80 text-center text-xs text-slate-400 bg-white">
        PLUS+ HEALTH Multi-Tenant Rehabilitation Platform © 2026 • NDHM & ABHA Compliant HMIS
      </footer>
    </div>
  );
}
