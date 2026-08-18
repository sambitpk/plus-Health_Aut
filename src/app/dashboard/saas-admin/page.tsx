"use client";

import React, { useState } from "react";
import { useApp, RehabCentreTenant } from "@/context/AppContext";
import {
  Building2,
  TrendingUp,
  Users,
  CheckCircle2,
  Plus,
  ShieldCheck,
  Building,
  DollarSign,
  Activity,
  Layers,
  ArrowUpRight,
  Search,
} from "lucide-react";

export default function SaaSAdminPortalPage() {
  const { centres, currentCentre, switchCentre, onboardNewCentre } = useApp();

  const [showOnboardModal, setShowOnboardModal] = useState(false);

  // Form State
  const [centreName, setCentreName] = useState("");
  const [centreType, setCentreType] = useState<"dedicated_autism" | "multi_discipline_rehab">("multi_discipline_rehab");
  const [city, setCity] = useState("Hyderabad");
  const [subscriptionTier, setSubscriptionTier] = useState<"Growth SaaS" | "Enterprise Hospital">("Enterprise Hospital");
  const [successAlert, setSuccessAlert] = useState<string | null>(null);

  const totalMRR = centres.reduce((sum, c) => sum + c.mrr, 0);
  const totalPatients = centres.reduce((sum, c) => sum + c.patientCount, 0);
  const totalTherapists = centres.reduce((sum, c) => sum + c.therapistCount, 0);

  const handleOnboardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!centreName.trim()) return;

    const newCentre = onboardNewCentre({
      name: centreName,
      type: centreType,
      typeLabel: centreType === "dedicated_autism" ? "Dedicated Autism Centre" : "Multi-Discipline Rehab",
      subscriptionTier,
      city,
      enabledModules:
        centreType === "multi_discipline_rehab"
          ? ["autism_emr", "aba_logger", "physiotherapy_cp", "adhd_tracker", "speech_audiology", "pharmacy"]
          : ["autism_emr", "aba_logger", "mchat_screening", "school_iep", "pharmacy"],
    });

    setShowOnboardModal(false);
    setCentreName("");
    setSuccessAlert(`Rehab Centre Tenant "${newCentre.name}" onboarded successfully!`);
    setTimeout(() => setSuccessAlert(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-purple-700 font-bold uppercase tracking-wider mb-1">
            <Building2 className="w-4 h-4 text-purple-600" />
            <span>SaaS Platform Super-Admin Portal</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Multi-Tenant Rehabilitation Centres Directory
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage multi-site rehab centres, subscription MRR, facility types & dynamic module feature flags
          </p>
        </div>

        <button
          onClick={() => setShowOnboardModal(true)}
          className="px-4 py-2.5 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center space-x-2 shadow-sm hover:opacity-95 transition-opacity shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Onboard New Rehab Centre</span>
        </button>
      </div>

      {successAlert && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 animate-pulse">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successAlert}</span>
        </div>
      )}

      {/* SaaS Platform KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-bold uppercase">
            <span>Platform MRR</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-mono">
            ₹{totalMRR.toLocaleString("en-IN")}
          </div>
          <div className="text-[11px] text-emerald-700 font-bold flex items-center space-x-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+18.4% Monthly SaaS Revenue</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-bold uppercase">
            <span>Active Tenant Centres</span>
            <Building2 className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {centres.length} Centres
          </div>
          <div className="text-[11px] text-purple-700 font-bold">
            Delivering Dedicated & Multi-Discipline Care
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-bold uppercase">
            <span>Total Patient Roster</span>
            <Users className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {totalPatients} Children
          </div>
          <div className="text-[11px] text-teal-700 font-bold">
            Across 3 Metro Hubs
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-bold uppercase">
            <span>Active Clinicians & Staff</span>
            <Activity className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {totalTherapists} Specialists
          </div>
          <div className="text-[11px] text-amber-700 font-bold">
            RCI Certified Therapists
          </div>
        </div>
      </div>

      {/* Multi-Tenant Directory Table */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Building className="w-5 h-5 text-purple-600" />
              <span>Multi-Tenant Rehabilitation Centres Directory</span>
            </h2>
            <p className="text-xs text-slate-500">Click any centre to switch active tenant context</p>
          </div>
          <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-200">
            {centres.length} Onboarded Tenants
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {centres.map((c) => {
            const isCurrent = c.id === currentCentre.id;
            return (
              <div
                key={c.id}
                className={`p-5 rounded-2xl border transition-all space-y-3 flex flex-col justify-between ${
                  isCurrent
                    ? "bg-teal-50/60 border-teal-500 shadow-md ring-2 ring-teal-400/20"
                    : "bg-slate-50/80 border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border font-mono bg-white text-slate-700 border-slate-200">
                      {c.city}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        c.type === "dedicated_autism"
                          ? "bg-purple-100 text-purple-900 border-purple-200"
                          : "bg-amber-100 text-amber-900 border-amber-200"
                      }`}
                    >
                      {c.typeLabel}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900">{c.name}</h3>

                  <div className="text-xs text-slate-600 space-y-1 pt-1">
                    <p>Subscription Tier: <strong className="text-slate-900">{c.subscriptionTier}</strong></p>
                    <p>SaaS Revenue: <strong className="text-emerald-700 font-mono">₹{c.mrr.toLocaleString("en-IN")}/mo</strong></p>
                    <p>Patients Enrolled: <strong className="text-slate-900">{c.patientCount}</strong> • Staff: <strong className="text-slate-900">{c.therapistCount}</strong></p>
                  </div>

                  <div className="pt-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Active Modules:</span>
                    <div className="flex flex-wrap gap-1">
                      {c.enabledModules.map((m) => (
                        <span key={m} className="px-1.5 py-0.5 rounded bg-white text-slate-700 font-mono text-[9px] border border-slate-200">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => switchCentre(c.id)}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors pt-3 ${
                    isCurrent
                      ? "bg-emerald-600 text-white shadow-2xs"
                      : "bg-slate-900 hover:bg-slate-800 text-white"
                  }`}
                >
                  {isCurrent ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-white" />
                      <span>Active Tenant Context</span>
                    </>
                  ) : (
                    <>
                      <Building2 className="w-4 h-4" />
                      <span>Switch to Centre Context</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal: Onboard New Rehab Centre */}
      {showOnboardModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-md w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Building2 className="w-5 h-5 text-purple-600" />
                <span>Onboard New Rehab Centre Tenant</span>
              </h3>
              <button onClick={() => setShowOnboardModal(false)} className="text-slate-400 font-bold text-xs">✕</button>
            </div>

            <form onSubmit={handleOnboardSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Rehabilitation Centre Name</label>
                <input
                  type="text"
                  placeholder="e.g. Sunrise Child Development Hospital"
                  value={centreName}
                  onChange={(e) => setCentreName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                  required
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Centre Facility Type</label>
                <select
                  value={centreType}
                  onChange={(e) => setCentreType(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900"
                >
                  <option value="multi_discipline_rehab">Multi-Discipline Rehab (Autism + CP, ADHD, Speech/Hearing)</option>
                  <option value="dedicated_autism">Dedicated Autism Centre of Excellence (Autism Only)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">City / Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Hyderabad"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Subscription Plan</label>
                  <select
                    value={subscriptionTier}
                    onChange={(e) => setSubscriptionTier(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900"
                  >
                    <option value="Enterprise Hospital">Enterprise Hospital (₹85k/mo)</option>
                    <option value="Growth SaaS">Growth SaaS (₹45k/mo)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <Plus className="w-4 h-4" />
                <span>Onboard Tenant & Provision Modules</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
