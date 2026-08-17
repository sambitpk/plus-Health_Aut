"use client";

import React, { useState } from "react";
import { useApp, DisciplineVisitBreakdown } from "@/context/AppContext";
import {
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Plus,
  Receipt,
  Building2,
  TrendingUp,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  ShoppingBag,
  Sparkles,
  Layers,
  Users,
  CalendarCheck,
  Compass,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";

export default function BillingPage() {
  const {
    selectedPatient,
    recordDeduction,
    topUpWallet,
    orderCarePackage,
    createCustomBundle,
    recordDisciplineVisitDeduction,
    therapists,
    currentPersona,
  } = useApp();

  const [deductSuccess, setDeductSuccess] = useState<string | null>(null);
  const [topUpSuccess, setTopUpSuccess] = useState<string | null>(null);
  const [packageOrderSuccess, setPackageOrderSuccess] = useState<string | null>(null);
  const [showTopUpModal, setShowTopUpModal] = useState<boolean>(false);
  const [showBundleModal, setShowBundleModal] = useState<boolean>(false);

  // Custom Bundle Builder state
  const [bundleName, setBundleName] = useState<string>("Longitudinal Multidisciplinary Care & Intervention Plan");
  const [bundlePrice, setBundlePrice] = useState<number>(65000);
  const [speechVisits, setSpeechVisits] = useState<number>(12);
  const [otVisits, setOtVisits] = useState<number>(12);
  const [abaVisits, setAbaVisits] = useState<number>(15);
  const [schoolVisits, setSchoolVisits] = useState<number>(5);

  const speechTherapist = therapists.find((t) => t.discipline === "Speech")?.name || "Rahul Verma (SLP)";
  const otTherapist = therapists.find((t) => t.discipline === "Occupational Therapy")?.name || "Sunita Deshmukh (OT)";
  const abaTherapist = therapists.find((t) => t.discipline === "ABA Specialist")?.name || "Ankit Mehta (BCBA)";

  const handleDeduct = () => {
    recordDeduction(selectedPatient.id);
    setDeductSuccess("1 Session Check-In Deducted from Ledger!");
    setTimeout(() => setDeductSuccess(null), 2500);
  };

  const handleDisciplineDeduct = (discipline: DisciplineVisitBreakdown["discipline"]) => {
    recordDisciplineVisitDeduction(selectedPatient.id, discipline);
    setDeductSuccess(`1 ${discipline} Session Completed & Logged!`);
    setTimeout(() => setDeductSuccess(null), 2500);
  };

  const handleTopUp = (amount: number) => {
    topUpWallet(selectedPatient.id, amount);
    setTopUpSuccess(`₹${amount.toLocaleString()} added to Caregiver Wallet!`);
    setShowTopUpModal(false);
    setTimeout(() => setTopUpSuccess(null), 2500);
  };

  const handleOrderStandardPackage = (name: string, sessions: number, price: number) => {
    if (selectedPatient.walletBalance < price) {
      alert("Insufficient wallet balance. Please top up your wallet first!");
      return;
    }
    orderCarePackage(selectedPatient.id, name, sessions, price);
    setPackageOrderSuccess(`Ordered ${name}! Wallet debited ₹${price.toLocaleString()}.`);
    setTimeout(() => setPackageOrderSuccess(null), 3000);
  };

  const handleCreateCustomBundle = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPatient.walletBalance < bundlePrice) {
      alert(`Insufficient wallet balance (₹${selectedPatient.walletBalance.toLocaleString()}). Please top up your wallet first!`);
      return;
    }

    const breakdown: DisciplineVisitBreakdown[] = [
      { discipline: "Speech", totalVisits: speechVisits, usedVisits: 0, assignedTherapist: speechTherapist },
      { discipline: "Occupational Therapy", totalVisits: otVisits, usedVisits: 0, assignedTherapist: otTherapist },
      { discipline: "ABA Therapy", totalVisits: abaVisits, usedVisits: 0, assignedTherapist: abaTherapist },
      { discipline: "School Visit", totalVisits: schoolVisits, usedVisits: 0, assignedTherapist: "Special Educator Team" },
    ];

    createCustomBundle(selectedPatient.id, bundleName, breakdown, bundlePrice, 6);
    setShowBundleModal(false);
    setPackageOrderSuccess(`Care Plan "${bundleName}" ordered! Caregiver Wallet debited ₹${bundlePrice.toLocaleString()}.`);
    setTimeout(() => setPackageOrderSuccess(null), 3500);
  };

  const remaining = selectedPatient.packageInfo.totalSessions - selectedPatient.packageInfo.usedSessions;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-purple-700 font-bold uppercase tracking-wider mb-1">
            <CreditCard className="w-4 h-4 text-purple-600" />
            <span>Enterprise Business & Lifelong Care Plan Engine</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Lifelong Care Packages & Digital Wallet Master
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Active Patient: <strong className="text-teal-700 font-bold">{selectedPatient.name}</strong> • Billing User: <strong className="text-slate-800 font-bold">{currentPersona.name}</strong>
          </p>
        </div>

        <div className="flex items-center space-x-2.5 flex-wrap gap-y-2">
          <button
            onClick={() => setShowBundleModal(true)}
            className="px-4 py-2.5 rounded-xl bg-purple-700 text-white font-bold text-xs flex items-center space-x-2 shadow-sm hover:bg-purple-800 transition-colors"
          >
            <Layers className="w-4 h-4" />
            <span>+ Build Customized Care Plan</span>
          </button>
          <button
            onClick={() => setShowTopUpModal(true)}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center space-x-2 shadow-sm hover:bg-emerald-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Top-Up Wallet</span>
          </button>
          <button className="px-4 py-2.5 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center space-x-2 shadow-sm hover:opacity-95 transition-opacity">
            <Receipt className="w-4 h-4" />
            <span>Generate Invoice</span>
          </button>
        </div>
      </div>

      {topUpSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 animate-pulse">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{topUpSuccess}</span>
        </div>
      )}

      {packageOrderSuccess && (
        <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold flex items-center space-x-2 animate-pulse">
          <Sparkles className="w-5 h-5 text-teal-600 shrink-0" />
          <span>{packageOrderSuccess}</span>
        </div>
      )}

      {deductSuccess && (
        <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 text-purple-800 text-xs font-bold flex items-center space-x-2 animate-pulse">
          <CalendarCheck className="w-5 h-5 text-purple-600 shrink-0" />
          <span>{deductSuccess}</span>
        </div>
      )}

      {/* Top Cards: Digital Wallet & Session Ledger */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Digital Wallet Card */}
        <div className="glass-card rounded-2xl p-6 border border-emerald-200 bg-emerald-50/40 space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-emerald-800 font-bold uppercase tracking-wider">Patient Care Wallet</span>
              <Wallet className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-3xl font-extrabold text-emerald-900 mt-2">
              ₹{selectedPatient.walletBalance.toLocaleString()}
            </div>
            <p className="text-xs text-emerald-700 font-medium mt-1">Dedicated Credits for Lifelong Interventions & Care Plans</p>
          </div>

          <button
            onClick={() => setShowTopUpModal(true)}
            className="w-full py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors shadow-2xs"
          >
            + Add Wallet Credits
          </button>
        </div>

        {/* Active Package Overall Meter */}
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-2 flex flex-col justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Active Care Plan</span>
            <div className="text-3xl font-extrabold text-sky-700 mt-1">
              {remaining} <span className="text-xs font-normal text-slate-400">/ {selectedPatient.packageInfo.totalSessions} Total Sessions Remaining</span>
            </div>
            <p className="text-xs text-teal-700 font-bold mt-1 truncate">{selectedPatient.packageInfo.packageName}</p>
          </div>

          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
            <div
              className="bg-teal-600 h-full transition-all duration-500"
              style={{ width: `${(selectedPatient.packageInfo.usedSessions / selectedPatient.packageInfo.totalSessions) * 100}%` }}
            />
          </div>
        </div>

        {/* Global Check-in Deduction Action Box */}
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-slate-50 space-y-3 flex flex-col justify-between">
          <div>
            <span className="text-xs font-extrabold text-purple-900 uppercase tracking-wider block">Therapist Session Check-In</span>
            <p className="text-xs text-slate-600 mt-1 font-medium">Log attendance and deduct 1 session from active care plan ledger.</p>
          </div>

          <button
            onClick={handleDeduct}
            disabled={remaining <= 0}
            className="w-full py-2.5 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-all disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Check-in & Log Session</span>
          </button>
        </div>
      </div>

      {/* Multi-Discipline Visit Breakdown Ledger */}
      {selectedPatient.packageInfo.breakdown && (
        <div className="glass-card rounded-2xl p-6 border border-purple-200 bg-purple-50/20 space-y-4">
          <div className="flex items-center justify-between border-b border-purple-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <HeartHandshake className="w-5 h-5 text-purple-600" />
                <span>Multidisciplinary Care Breakdown ({selectedPatient.packageInfo.packageName})</span>
              </h2>
              <p className="text-xs text-slate-500">Therapist allocation and session tracking across lifelong developmental disciplines</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-900 border border-purple-200">
              Active Multidisciplinary Plan
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {selectedPatient.packageInfo.breakdown.map((item, idx) => {
              const itemRemaining = item.totalVisits - item.usedVisits;
              const percent = Math.round((item.usedVisits / item.totalVisits) * 100);
              return (
                <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-2.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 text-xs">{item.discipline}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200">
                        {itemRemaining} Left
                      </span>
                    </div>
                    <p className="text-[11px] text-purple-800 font-bold mt-1">Assigned: {item.assignedTherapist}</p>
                    <div className="text-xl font-extrabold text-slate-800 mt-1">
                      {item.usedVisits} <span className="text-xs text-slate-400 font-normal">/ {item.totalVisits} Sessions Done</span>
                    </div>

                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-2 border border-slate-200">
                      <div className="bg-purple-600 h-full transition-all duration-500" style={{ width: `${percent}%` }} />
                    </div>
                  </div>

                  <button
                    onClick={() => handleDisciplineDeduct(item.discipline)}
                    disabled={itemRemaining <= 0}
                    className="w-full py-1.5 rounded-lg bg-slate-900 text-white font-bold text-[11px] hover:bg-purple-800 transition-colors disabled:opacity-40"
                  >
                    Log {item.discipline} Session
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Package Master & Catalog Options */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-teal-600" />
            <span>Structured Autism Intervention Care Packages</span>
          </h2>
          <button
            onClick={() => setShowBundleModal(true)}
            className="px-3.5 py-1.5 rounded-xl bg-purple-50 text-purple-800 border border-purple-200 font-bold text-xs hover:bg-purple-100 transition-colors"
          >
            + Create Custom Care Plan
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Longitudinal Care Plan Card */}
          <div className="p-5 rounded-2xl bg-purple-50/60 border border-purple-200 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-extrabold text-purple-950 text-sm">
                <span className="flex items-center space-x-1.5">
                  <Layers className="w-4 h-4 text-purple-600" />
                  <span>Longitudinal Care Plan (44 Sessions)</span>
                </span>
                <span className="text-purple-700 font-mono text-base">₹65,000</span>
              </div>
              <p className="text-slate-600 leading-relaxed font-medium mt-1">
                Integrated care plan covering 12 Speech + 12 OT + 15 ABA sessions + 5 School transition visits.
              </p>
            </div>

            <button
              onClick={() => setShowBundleModal(true)}
              className="w-full py-2.5 rounded-xl bg-purple-700 text-white font-bold text-xs hover:bg-purple-800 transition-colors shadow-2xs flex items-center justify-center space-x-2"
            >
              <Layers className="w-4 h-4" />
              <span>Configure & Order Care Plan</span>
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-extrabold text-slate-900 text-sm">
                <span>Comprehensive Intervention Package (36 Sessions)</span>
                <span className="text-teal-700 font-mono text-base">₹45,000</span>
              </div>
              <p className="text-slate-600 leading-relaxed font-medium mt-1">
                Includes 12 Speech Therapy + 12 Occupational Therapy + 12 ABA Therapy sessions + Parent Training modules.
              </p>
            </div>

            <button
              onClick={() => handleOrderStandardPackage("Comprehensive Intervention Package (36 Sessions)", 36, 45000)}
              className="w-full py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 transition-colors shadow-2xs flex items-center justify-center space-x-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order Package (₹45,000)</span>
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-extrabold text-slate-900 text-sm">
                <span>Early Intervention Starter Pack (12 Sessions)</span>
                <span className="text-teal-700 font-mono text-base">₹16,500</span>
              </div>
              <p className="text-slate-600 leading-relaxed font-medium mt-1">
                Designed for toddlers under 3 displaying early social communication delays (M-CHAT Moderate Risk).
              </p>
            </div>

            <button
              onClick={() => handleOrderStandardPackage("Early Intervention Starter Pack (12 Sessions)", 12, 16500)}
              className="w-full py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 transition-colors shadow-2xs flex items-center justify-center space-x-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order Package (₹16,500)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Wallet Transaction Audit Ledger */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
        <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center space-x-2">
          <Receipt className="w-5 h-5 text-purple-600" />
          <span>Patient Wallet Statement & Audit Ledger</span>
        </h2>

        <div className="space-y-2">
          {selectedPatient.walletTransactions.map((tx) => (
            <div
              key={tx.id}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    tx.type === "credit" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                  }`}
                >
                  {tx.type === "credit" ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </div>
                <div>
                  <span className="font-bold text-slate-900">{tx.description}</span>
                  <p className="text-[10px] text-slate-400 font-medium">{tx.date}</p>
                </div>
              </div>

              <span
                className={`font-mono font-extrabold text-sm ${
                  tx.type === "credit" ? "text-emerald-700" : "text-rose-700"
                }`}
              >
                {tx.type === "credit" ? "+" : "-"}₹{tx.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal 1: Create Custom Care Plan Builder */}
      {showBundleModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-xl w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Layers className="w-5 h-5 text-purple-600" />
                <span>Configure Customized Multidisciplinary Care Plan</span>
              </h3>
              <button
                onClick={() => setShowBundleModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCustomBundle} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Care Plan Title</label>
                <input
                  type="text"
                  value={bundleName}
                  onChange={(e) => setBundleName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Speech Sessions</label>
                  <input
                    type="number"
                    value={speechVisits}
                    onChange={(e) => setSpeechVisits(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-bold"
                  />
                  <span className="text-[10px] text-purple-700 block mt-1">Assigned: {speechTherapist}</span>
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">OT & Sensory Sessions</label>
                  <input
                    type="number"
                    value={otVisits}
                    onChange={(e) => setOtVisits(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-bold"
                  />
                  <span className="text-[10px] text-purple-700 block mt-1">Assigned: {otTherapist}</span>
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">ABA Behavior Sessions</label>
                  <input
                    type="number"
                    value={abaVisits}
                    onChange={(e) => setAbaVisits(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-bold"
                  />
                  <span className="text-[10px] text-purple-700 block mt-1">Assigned: {abaTherapist}</span>
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">School & Transition Visits</label>
                  <input
                    type="number"
                    value={schoolVisits}
                    onChange={(e) => setSchoolVisits(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-bold"
                  />
                  <span className="text-[10px] text-purple-700 block mt-1">Assigned: Special Educator Team</span>
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Care Plan Fee (₹)</label>
                <input
                  type="number"
                  value={bundlePrice}
                  onChange={(e) => setBundlePrice(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-mono font-extrabold text-sm"
                  required
                />
                <p className="text-[10px] text-slate-500 mt-1">
                  Will deduct ₹{bundlePrice.toLocaleString()} from Caregiver Wallet Balance (Available: ₹{selectedPatient.walletBalance.toLocaleString()}).
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-purple-700 text-white font-bold text-xs hover:bg-purple-800 transition-colors shadow-md flex items-center justify-center space-x-2"
              >
                <Layers className="w-4 h-4" />
                <span>Confirm & Order Care Plan</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Top Up Wallet Modal */}
      {showTopUpModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-md w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Wallet className="w-5 h-5 text-emerald-600" />
                <span>Top-Up Patient Care Wallet</span>
              </h3>
              <button
                onClick={() => setShowTopUpModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-xs"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Select or simulate a digital payment deposit into {selectedPatient.name}&apos;s therapy wallet.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {[10000, 25000, 50000, 75000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => handleTopUp(amt)}
                  className="py-3 px-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 text-slate-900 font-extrabold text-xs flex flex-col items-center justify-center transition-all"
                >
                  <span className="text-emerald-700 font-mono text-sm">+₹{amt.toLocaleString()}</span>
                  <span className="text-[10px] text-slate-500 font-normal mt-0.5">Instant Deposit</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
