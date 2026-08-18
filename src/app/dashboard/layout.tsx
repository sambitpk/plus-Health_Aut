"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp, PERSONAS, RoleType } from "@/context/AppContext";
import {
  Activity,
  LayoutDashboard,
  SearchCheck,
  FileSpreadsheet,
  Target,
  LineChart,
  Home,
  GraduationCap,
  CreditCard,
  Building2,
  Users,
  LogOut,
  ChevronDown,
  Bell,
  Search,
  CheckCircle2,
  Pill,
  UserPlus,
  ShieldAlert,
  Plus,
  Menu,
  X,
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    currentPersona,
    switchPersona,
    patients,
    selectedPatientId,
    selectPatient,
    selectedPatient,
    addNewPatient,
    logout,
    centres,
    currentCentre,
    switchCentre,
  } = useApp();

  const [showPatientMenu, setShowPatientMenu] = useState(false);
  const [showCentreMenu, setShowCentreMenu] = useState(false);
  const [showNewPatientModal, setShowNewPatientModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // New Patient Form State
  const [patientName, setPatientName] = useState("");
  const [patientAge, setPatientAge] = useState("4 Years 2 Months");
  const [patientGender, setPatientGender] = useState("Male");
  const [diagnosis, setDiagnosis] = useState("Autism Spectrum Disorder (Level 2 Support Required)");
  const [dsm5Code, setDsm5Code] = useState("299.00 (ASD Level 2)");
  const [icd11Code, setIcd11Code] = useState("6A02.0 (Autism Spectrum Disorder)");
  const [initialWallet, setInitialWallet] = useState(35000);
  const [registeredSuccess, setRegisteredSuccess] = useState<string | null>(null);

  const handleRegisterPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    const newPt = addNewPatient({
      name: patientName,
      age: patientAge,
      gender: patientGender,
      diagnosis,
      dsm5Code,
      icd11Code,
      initialWallet,
    });

    setRegisteredSuccess(`Patient Registered Successfully! Auto-Generated UHID: ${newPt.uhid}`);
    setPatientName("");
    setTimeout(() => {
      setRegisteredSuccess(null);
      setShowNewPatientModal(false);
    }, 2500);
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const getNavItemsForPersona = (roleId: RoleType) => {
    const isMultiDiscipline = currentCentre.type === "multi_discipline_rehab";

    let items: Array<{ name: string; href: string; icon: any; badge?: string }> = [];

    switch (roleId) {
      case "parent":
        items = [
          { name: "Parent Engagement Hub", href: "/dashboard/parent-portal", icon: Home },
          { name: "Child SMART Goals", href: "/dashboard/therapy-planning", icon: Target },
          { name: "School IEP Progress", href: "/dashboard/school-iep", icon: GraduationCap },
          { name: "Care Wallet & Packages", href: "/dashboard/billing", icon: CreditCard, badge: "Wallet" },
        ];
        break;
      case "therapist":
        items = [
          { name: "Therapy & SMART Goals", href: "/dashboard/therapy-planning", icon: Target },
          { name: "Multidisciplinary EMR", href: "/dashboard/emr", icon: FileSpreadsheet, badge: "ICD-11" },
          { name: "Digital ABA Platform", href: "/dashboard/aba-logger", icon: LineChart, badge: "Live" },
          { name: "Parent Engagement", href: "/dashboard/parent-portal", icon: Home },
          { name: "School IEP Hub", href: "/dashboard/school-iep", icon: GraduationCap },
        ];
        break;
      case "aba":
        items = [
          { name: "Digital ABA Platform", href: "/dashboard/aba-logger", icon: LineChart, badge: "Live" },
          { name: "Therapy & SMART Goals", href: "/dashboard/therapy-planning", icon: Target },
          { name: "Multidisciplinary EMR", href: "/dashboard/emr", icon: FileSpreadsheet, badge: "ICD-11" },
          { name: "School IEP Hub", href: "/dashboard/school-iep", icon: GraduationCap },
        ];
        break;
      case "school":
        items = [
          { name: "School IEP Hub", href: "/dashboard/school-iep", icon: GraduationCap },
          { name: "Therapy & SMART Goals", href: "/dashboard/therapy-planning", icon: Target },
          { name: "Parent Engagement", href: "/dashboard/parent-portal", icon: Home },
        ];
        break;
      case "admin":
        items = [
          { name: "SaaS Admin & Tenants", href: "/dashboard/saas-admin", icon: Building2, badge: "SaaS" },
          { name: "Package & Wallet", href: "/dashboard/billing", icon: CreditCard, badge: "Wallet" },
          { name: "Pharmacy Dispensary", href: "/dashboard/pharmacy", icon: Pill, badge: "Rx" },
          { name: "Therapist Onboarding", href: "/dashboard/therapist-onboarding", icon: UserPlus },
          { name: "Autism Registry", href: "/dashboard/registry", icon: Building2 },
          { name: "Doctor Overview", href: "/dashboard", icon: LayoutDashboard },
        ];
        break;
      case "doctor":
      default:
        items = [
          { name: "Doctor Consultation Queue", href: "/dashboard", icon: LayoutDashboard },
          { name: "Early Screening", href: "/dashboard/screening", icon: SearchCheck, badge: "M-CHAT" },
          { name: "Multidisciplinary EMR", href: "/dashboard/emr", icon: FileSpreadsheet, badge: "ICD-11" },
          { name: "Therapy & SMART Goals", href: "/dashboard/therapy-planning", icon: Target },
          { name: "Digital ABA Platform", href: "/dashboard/aba-logger", icon: LineChart, badge: "Live" },
          { name: "Pharmacy Dispensary", href: "/dashboard/pharmacy", icon: Pill, badge: "Rx" },
          { name: "Parent Engagement", href: "/dashboard/parent-portal", icon: Home },
          { name: "School IEP Hub", href: "/dashboard/school-iep", icon: GraduationCap },
          { name: "Therapist Onboarding", href: "/dashboard/therapist-onboarding", icon: UserPlus },
          { name: "Package & Wallet", href: "/dashboard/billing", icon: CreditCard, badge: "Wallet" },
          { name: "Autism Registry", href: "/dashboard/registry", icon: Building2 },
          { name: "SaaS Admin & Tenants", href: "/dashboard/saas-admin", icon: Building2, badge: "SaaS" },
        ];
        break;
    }

    if (isMultiDiscipline && roleId !== "parent") {
      items.splice(3, 0, {
        name: "Multi-Discipline Rehab",
        href: "/dashboard/rehab-streams",
        icon: Activity,
        badge: "CP & ADHD",
      });
    }

    return items;
  };

  const navItems = getNavItemsForPersona(currentPersona.id);


  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Top Header */}
      <header className="h-16 border-b border-slate-200/90 px-4 sm:px-6 flex items-center justify-between glass-header fixed top-0 left-0 right-0 z-40 bg-white/90">
        {/* Left: Hamburger Toggle (Mobile) + Brand Logo & Patient Selector */}
        <div className="flex items-center space-x-3 sm:space-x-6">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Toggle Navigation Drawer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link href="/dashboard" className="flex items-center space-x-2.5 group">
            <img src="/logo.png" alt="plus+" className="h-7 sm:h-8 w-auto object-contain group-hover:scale-105 transition-transform" />
            <div className="border-l border-slate-200 pl-2 hidden sm:block">
              <span className="text-xs font-extrabold tracking-tight text-slate-900 block leading-none">HEALTH</span>
              <span className="text-[9px] text-teal-700 font-bold uppercase tracking-wider block mt-0.5">Autism Centre of Excellence</span>
            </div>
          </Link>

          {/* Rehab Centre Tenant Switcher Pill */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setShowCentreMenu(!showCentreMenu)}
              className="flex items-center space-x-2 bg-teal-50/80 border border-teal-200 hover:border-teal-400 px-3 py-1.5 rounded-lg text-xs transition-colors shadow-2xs"
            >
              <Building2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span className="font-bold text-teal-900 truncate max-w-[150px]">{currentCentre.name}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold border ${
                currentCentre.type === "dedicated_autism"
                  ? "bg-purple-100 text-purple-800 border-purple-200"
                  : "bg-amber-100 text-amber-900 border-amber-200"
              }`}>
                {currentCentre.typeLabel}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            </button>

            {showCentreMenu && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 p-2 glass-card divide-y divide-slate-100">
                <div className="py-1">
                  <div className="text-[10px] uppercase font-bold text-slate-400 px-3 py-1.5 tracking-wider">Switch Rehab Centre Tenant</div>
                  {centres.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        switchCentre(c.id);
                        setShowCentreMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between hover:bg-slate-50 transition-colors ${
                        c.id === currentCentre.id ? "bg-teal-50 text-teal-800 font-bold border border-teal-200" : "text-slate-700"
                      }`}
                    >
                      <div>
                        <div className="font-bold text-slate-900">{c.name}</div>
                        <div className="text-[10px] text-slate-500">{c.city} • {c.typeLabel}</div>
                      </div>
                      {c.id === currentCentre.id && <CheckCircle2 className="w-4 h-4 text-teal-600" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Patient Selector Pill */}
          <div className="relative">
            <button
              onClick={() => setShowPatientMenu(!showPatientMenu)}
              className="flex items-center space-x-1.5 sm:space-x-2 bg-slate-100/90 border border-slate-200 hover:border-teal-400 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs transition-colors shadow-2xs"
            >
              <Users className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span className="text-slate-500 font-medium hidden sm:inline">Patient:</span>
              <span className="font-bold text-slate-900 truncate max-w-[90px] sm:max-w-none">{selectedPatient.name}</span>
              <span className="text-[10px] px-1 rounded bg-teal-50 text-teal-700 font-mono font-bold border border-teal-200 hidden md:inline">
                {selectedPatient.uhid}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>


            {showPatientMenu && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-2 glass-card">
                <div className="text-[10px] uppercase font-bold text-slate-400 px-3 py-1.5 tracking-wider font-mono">
                  {currentCentre.city} Patient EMRs ({patients.filter((p) => !p.centreId || p.centreId === currentCentre.id).length})
                </div>
                {patients
                  .filter((pt) => !pt.centreId || pt.centreId === currentCentre.id)
                  .map((pt) => (
                    <button
                      key={pt.id}
                      onClick={() => {
                        selectPatient(pt.id);
                        setShowPatientMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between hover:bg-slate-50 transition-colors ${
                        pt.id === selectedPatientId ? "bg-teal-50/80 text-teal-800 font-semibold border border-teal-200" : "text-slate-700"
                      }`}
                    >
                      <div>
                        <div className="font-bold text-slate-900">{pt.name}</div>
                        <div className="text-[10px] text-slate-500">{pt.uhid} • {pt.age}</div>
                      </div>
                      {pt.id === selectedPatientId && <CheckCircle2 className="w-4 h-4 text-teal-600" />}
                    </button>
                  ))}
              </div>
            )}
          </div>

          {/* Register New Patient Button */}
          {currentPersona.id !== "parent" && (
            <button
              onClick={() => setShowNewPatientModal(true)}
              className="hidden md:flex items-center space-x-1.5 bg-teal-600 hover:bg-teal-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors shadow-2xs shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Register Patient</span>
            </button>
          )}
        </div>

        {/* Right: Authenticated Persona Badge + Logout */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* User Profile Badge */}
          <div className="flex items-center space-x-2 bg-slate-100/90 border border-slate-200 px-2.5 sm:px-3 py-1.5 rounded-full text-xs shadow-2xs">
            <img
              src={currentPersona.avatar}
              alt={currentPersona.name}
              className="w-5 sm:w-6 h-5 sm:h-6 rounded-full object-cover border border-slate-200 shrink-0"
            />
            <div className="text-left hidden sm:block">
              <span className="font-bold text-slate-900 block leading-tight text-[11px]">
                {currentPersona.name}
              </span>
              <span className="text-[9px] text-teal-700 font-bold block leading-none">
                {currentPersona.roleTitle}
              </span>
            </div>
          </div>

          {/* Direct Sign Out Button */}
          <button
            onClick={handleLogout}
            className="flex items-center space-x-1 px-2.5 sm:px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-700 font-bold text-xs transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Body Layout */}
      <div className="flex flex-1 pt-16 relative">
        {/* Desktop Sidebar (lg:flex) */}
        <aside className="w-64 border-r border-slate-200/90 bg-white fixed top-16 bottom-0 left-0 z-30 p-4 hidden lg:flex flex-col justify-between overflow-y-auto">
          <div className="space-y-1">
            <div className="text-[10px] uppercase font-extrabold text-teal-800 px-3 py-2 tracking-wider">
              Care Journey Modules
            </div>

            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-teal-50 text-teal-800 border border-teal-200/80 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-teal-700" : "text-slate-400"}`} />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${
                      isActive ? "bg-teal-100 text-teal-800" : "bg-slate-100 text-slate-500"
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Active Patient Card in Sidebar Footer */}
          <div className="glass-card rounded-xl p-3.5 border border-slate-200/80 bg-slate-50/50">
            <div className="flex items-center space-x-2 mb-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span className="text-[11px] font-bold text-slate-800">Active Patient Status</span>
            </div>
            <div className="text-xs font-extrabold text-teal-700">{selectedPatient.name}</div>
            <div className="text-[10px] text-slate-500 mt-0.5 truncate">{selectedPatient.diagnosis}</div>
            <div className="mt-2.5 flex items-center justify-between text-[10px] border-t border-slate-200 pt-2 text-slate-500 font-medium">
              <span>ABHA: {selectedPatient.abhaId}</span>
            </div>
          </div>
        </aside>

        {/* Mobile Navigation Drawer (Overlay on lg:hidden) */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Slide-Over Drawer Content */}
            <div className="relative bg-white w-72 max-w-full h-full p-5 flex flex-col justify-between z-10 shadow-2xl overflow-y-auto">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center space-x-2">
                    <img src="/logo.png" alt="plus+" className="h-6 w-auto" />
                    <span className="text-xs font-extrabold text-slate-900 uppercase tracking-tight">PLUS+ HEALTH</span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile User Profile Header */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center space-x-3 text-xs">
                  <img
                    src={currentPersona.avatar}
                    alt={currentPersona.name}
                    className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                  <div>
                    <span className="font-extrabold text-slate-900 block">{currentPersona.name}</span>
                    <span className="text-[10px] text-teal-700 font-bold block">{currentPersona.roleTitle}</span>
                  </div>
                </div>

                <div className="text-[10px] uppercase font-extrabold text-teal-800 px-2 tracking-wider pt-2">
                  Care Journey Modules
                </div>

                <div className="space-y-1">
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                          isActive
                            ? "bg-teal-50 text-teal-800 border border-teal-200 shadow-2xs"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className={`w-4 h-4 ${isActive ? "text-teal-700" : "text-slate-400"}`} />
                          <span>{item.name}</span>
                        </div>
                        {item.badge && (
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${
                            isActive ? "bg-teal-100 text-teal-800" : "bg-slate-100 text-slate-500"
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Drawer Footer Logout */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs flex items-center justify-center space-x-2 hover:bg-rose-100 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Workspace Area */}
        <main className="flex-1 lg:ml-64 p-4 sm:p-6 bg-slate-50 overflow-x-hidden">
          {children}
        </main>
      </div>

      {/* Modal: Register New Patient Workflow */}
      {showNewPatientModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Plus className="w-5 h-5 text-teal-600" />
                <span>Register New Patient (+ Auto UHID)</span>
              </h3>
              <button
                onClick={() => setShowNewPatientModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {registeredSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 animate-pulse">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{registeredSuccess}</span>
              </div>
            )}

            <form onSubmit={handleRegisterPatient} className="space-y-3.5 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Child Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Master Rohan Gupta"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Age</label>
                  <input
                    type="text"
                    placeholder="e.g. 4 Years 2 Months"
                    value={patientAge}
                    onChange={(e) => setPatientAge(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Gender</label>
                  <select
                    value={patientGender}
                    onChange={(e) => setPatientGender(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-bold focus:outline-none focus:border-teal-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Clinical Diagnosis Baseline</label>
                <input
                  type="text"
                  placeholder="e.g. Autism Spectrum Disorder (Level 2 Support Required)"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">DSM-5 Diagnostic Code</label>
                  <input
                    type="text"
                    placeholder="299.00 (ASD Level 2)"
                    value={dsm5Code}
                    onChange={(e) => setDsm5Code(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">WHO ICD-11 Code</label>
                  <input
                    type="text"
                    placeholder="6A02.0 (ASD)"
                    value={icd11Code}
                    onChange={(e) => setIcd11Code(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Initial Caregiver Wallet Deposit (₹)</label>
                <input
                  type="number"
                  value={initialWallet}
                  onChange={(e) => setInitialWallet(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-mono font-extrabold text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <Plus className="w-4 h-4" />
                <span>Register Patient & Generate EMR Record</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
