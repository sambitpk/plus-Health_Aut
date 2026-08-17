"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp, Patient } from "@/context/AppContext";
import {
  SearchCheck,
  FileSpreadsheet,
  Target,
  LineChart,
  Home,
  GraduationCap,
  CreditCard,
  Building2,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  MoreVertical,
  Stethoscope,
  Pill,
  MessageSquareText,
  Search,
  UserCheck,
  Sparkles,
  Calendar,
} from "lucide-react";

export default function OverviewDashboardPage() {
  const router = useRouter();
  const {
    currentPersona,
    patients,
    selectedPatient,
    selectPatient,
    addPrescription,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeMenuPatientId, setActiveMenuPatientId] = useState<string | null>(null);
  const [activeConsultationPatient, setActiveConsultationPatient] = useState<Patient | null>(null);

  // Modal states
  const [rxModalPatient, setRxModalPatient] = useState<Patient | null>(null);
  const [parentReqModalPatient, setParentReqModalPatient] = useState<Patient | null>(null);

  // E-Rx Form State
  const [drugName, setDrugName] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("");
  const [notes, setNotes] = useState("");
  const [rxSuccessAlert, setRxSuccessAlert] = useState<string | null>(null);

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.uhid.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStartConsultation = (pt: Patient) => {
    selectPatient(pt.id);
    setActiveConsultationPatient(pt);
    setActiveMenuPatientId(null);
  };

  const handleOpenEMR = (pt: Patient) => {
    selectPatient(pt.id);
    setActiveMenuPatientId(null);
    router.push("/dashboard/emr");
  };

  const handleOpenScreening = (pt: Patient) => {
    selectPatient(pt.id);
    setActiveMenuPatientId(null);
    router.push("/dashboard/screening");
  };

  const handleOpenRxModal = (pt: Patient) => {
    selectPatient(pt.id);
    setRxModalPatient(pt);
    setActiveMenuPatientId(null);
  };

  const handleOpenParentReqModal = (pt: Patient) => {
    selectPatient(pt.id);
    setParentReqModalPatient(pt);
    setActiveMenuPatientId(null);
  };

  const handleSubmitRx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rxModalPatient || !drugName.trim()) return;
    addPrescription(rxModalPatient.id, drugName, dosage || "1.5 mg", frequency || "Once daily", notes || "Prescribed during doctor consultation");
    setRxSuccessAlert(`E-Prescription issued for ${drugName}! Sent directly to Pharmacy Dispensary queue.`);
    setDrugName("");
    setDosage("");
    setFrequency("");
    setNotes("");
    setTimeout(() => {
      setRxSuccessAlert(null);
      setRxModalPatient(null);
    }, 2500);
  };

  const pendingParentRequestsCount = patients.filter(
    (p) => p.consultationRequest?.status === "Parent Follow-Up Requested"
  ).length;

  const screeningFlagsCount = patients.filter(
    (p) => p.screening.some((s) => s.riskLevel === "High Risk")
  ).length;

  return (
    <div className="space-y-6">
      {/* Doctor Workstation Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-100/30 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs text-teal-700 font-bold uppercase tracking-wider mb-1">
              <Stethoscope className="w-4 h-4 text-teal-600" />
              <span>Pediatric Neurology & Developmental Consultation Workstation</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
              Welcome, Doctor <span className="gradient-text">{currentPersona.name}</span>
            </h1>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              Role: <strong className="text-slate-800 font-bold">{currentPersona.roleTitle}</strong> • Active Consultation Queue: <strong className="text-teal-700 font-bold">{patients.length} Patients</strong>
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              href="/dashboard/screening"
              className="px-4 py-2.5 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
            >
              <SearchCheck className="w-4 h-4" />
              <span>Run M-CHAT Screening</span>
            </Link>
            <Link
              href="/dashboard/emr"
              className="px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs flex items-center space-x-2 hover:bg-slate-200/80 transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4 text-teal-600" />
              <span>Multidisciplinary EMR</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Active Consultation Banner */}
      {activeConsultationPatient && (
        <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900 text-xs flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-sm animate-pulse">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center font-extrabold text-sm shrink-0">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-sm block text-teal-950">
                ACTIVE CONSULTATION IN PROGRESS: {activeConsultationPatient.name}
              </span>
              <p className="text-teal-800 text-[11px]">
                UHID: {activeConsultationPatient.uhid} • Age: {activeConsultationPatient.age} • Diagnosis: {activeConsultationPatient.diagnosis}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => router.push("/dashboard/emr")}
              className="px-3.5 py-1.5 rounded-lg bg-teal-700 text-white font-bold text-xs hover:bg-teal-800 transition-colors"
            >
              Open Patient EMR
            </button>
            <button
              onClick={() => setActiveConsultationPatient(null)}
              className="px-3.5 py-1.5 rounded-lg bg-white border border-teal-200 text-teal-800 font-bold text-xs hover:bg-teal-100/50 transition-colors"
            >
              End Session
            </button>
          </div>
        </div>
      )}

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Assigned Patients */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-2">
            <span>Assigned Patient Queue</span>
            <UserCheck className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 flex items-center space-x-2">
            <span>{patients.length}</span>
            <span className="text-xs font-normal text-slate-500">Active Cases</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Registered under Dr. {currentPersona.name.split(" ")[1] || "Pediatrician"}
          </p>
        </div>

        {/* Pending Parent Follow-Ups */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-2">
            <span>Parent Follow-Up Requests</span>
            <MessageSquareText className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-amber-600 flex items-center space-x-2">
            <span>{pendingParentRequestsCount}</span>
            <span className="text-[10px] text-amber-800 font-bold px-2 py-0.5 rounded bg-amber-50 border border-amber-200">
              Needs Review
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Medication & sensory review requests
          </p>
        </div>

        {/* High Risk M-CHAT Screening Flags */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-2">
            <span>High Risk Screening Flags</span>
            <SearchCheck className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-extrabold text-rose-600 flex items-center space-x-2">
            <span>{screeningFlagsCount}</span>
            <span className="text-[10px] text-rose-800 font-bold px-2 py-0.5 rounded bg-rose-50 border border-rose-200">
              M-CHAT Flagged
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Requires formal pediatric evaluation
          </p>
        </div>

        {/* Completed Consultations Today */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-2">
            <span>Completed Today</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 flex items-center space-x-2">
            <span>4</span>
            <span className="text-xs font-normal text-slate-500">Consultations</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            EMR notes & e-prescriptions dispatched
          </p>
        </div>
      </div>

      {/* Main Section: Doctor Patient Consultation Queue */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
        {/* Search & Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center space-x-2">
              <Stethoscope className="w-5 h-5 text-teal-600" />
              <span>Doctor Patient Consultation Queue</span>
            </h2>
            <p className="text-xs text-slate-500">
              Click the <strong className="text-slate-700">Three-Dot (...) Action Menu</strong> on any row to start consultation, view EMR, or prescribe medication
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by patient name, UHID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-teal-500 font-medium"
            />
          </div>
        </div>

        {/* Patient Table Queue */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider bg-slate-50/70">
                <th className="py-3 px-4">Patient Profile</th>
                <th className="py-3 px-4">UHID & ABHA ID</th>
                <th className="py-3 px-4">Diagnosis & Codes</th>
                <th className="py-3 px-4">Consultation Request Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((pt) => {
                const isSelected = selectedPatient.id === pt.id;
                const isMenuOpen = activeMenuPatientId === pt.id;

                return (
                  <tr
                    key={pt.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      isSelected ? "bg-teal-50/40" : ""
                    }`}
                  >
                    {/* Patient Profile */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={pt.photo}
                          alt={pt.name}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-2xs"
                        />
                        <div>
                          <span className="font-extrabold text-slate-900 text-sm block">
                            {pt.name}
                          </span>
                          <span className="text-[11px] text-slate-500 font-medium">
                            {pt.gender} • {pt.age}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* UHID & ABHA */}
                    <td className="py-3.5 px-4">
                      <div className="space-y-0.5 font-mono text-[11px]">
                        <span className="font-bold text-teal-700 block">{pt.uhid}</span>
                        <span className="text-slate-400 block">{pt.abhaId}</span>
                      </div>
                    </td>

                    {/* Diagnosis & Codes */}
                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="space-y-1">
                        <span className="font-bold text-slate-800 text-xs block truncate">
                          {pt.diagnosis}
                        </span>
                        <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
                          <span className="px-1.5 py-0.5 rounded bg-purple-50 text-purple-800 font-mono text-[10px] font-bold border border-purple-200">
                            DSM-5: {pt.dsm5Code.split(" ")[0]}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-sky-50 text-sky-800 font-mono text-[10px] font-bold border border-sky-200">
                            ICD-11: {pt.icd11Code.split(" ")[0]}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Consultation Request Status */}
                    <td className="py-3.5 px-4">
                      {pt.consultationRequest ? (
                        <div className="space-y-1">
                          <span
                            className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                              pt.consultationRequest.status === "Parent Follow-Up Requested"
                                ? "bg-amber-50 text-amber-800 border-amber-200"
                                : "bg-rose-50 text-rose-800 border-rose-200"
                            }`}
                          >
                            <MessageSquareText className="w-3 h-3" />
                            <span>{pt.consultationRequest.status}</span>
                          </span>
                          <p className="text-[10px] text-slate-500 line-clamp-1 font-medium">
                            By {pt.consultationRequest.requestedBy}: {pt.consultationRequest.reason}
                          </p>
                        </div>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                          <CheckCircle2 className="w-3 h-3 text-slate-400" />
                          <span>Routine Progress Follow-up</span>
                        </span>
                      )}
                    </td>

                    {/* Three Dot Actions Menu */}
                    <td className="py-3.5 px-4 text-right relative">
                      <div className="inline-block text-left">
                        <button
                          onClick={() =>
                            setActiveMenuPatientId(isMenuOpen ? null : pt.id)
                          }
                          className="p-2 rounded-xl hover:bg-slate-200/80 text-slate-600 transition-colors focus:outline-none"
                          title="Actions Menu"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {/* Three-Dot Dropdown Menu Popover */}
                        {isMenuOpen && (
                          <div className="origin-top-right absolute right-4 mt-1 w-56 rounded-2xl shadow-xl bg-white border border-slate-200 z-50 divide-y divide-slate-100 text-xs">
                            <div className="py-1">
                              <button
                                onClick={() => handleStartConsultation(pt)}
                                className="w-full text-left px-4 py-2.5 text-teal-800 font-bold hover:bg-teal-50 flex items-center space-x-2"
                              >
                                <Stethoscope className="w-4 h-4 text-teal-600" />
                                <span>Start Consultation</span>
                              </button>
                            </div>

                            <div className="py-1 font-medium text-slate-700">
                              <button
                                onClick={() => handleOpenEMR(pt)}
                                className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center space-x-2"
                              >
                                <FileSpreadsheet className="w-4 h-4 text-purple-600" />
                                <span>View EMR & ICD-11</span>
                              </button>

                              <button
                                onClick={() => handleOpenScreening(pt)}
                                className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center space-x-2"
                              >
                                <SearchCheck className="w-4 h-4 text-rose-600" />
                                <span>Run M-CHAT Screening</span>
                              </button>

                              <button
                                onClick={() => handleOpenRxModal(pt)}
                                className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center space-x-2"
                              >
                                <Pill className="w-4 h-4 text-emerald-600" />
                                <span>Issue E-Prescription</span>
                              </button>
                            </div>

                            {pt.consultationRequest && (
                              <div className="py-1">
                                <button
                                  onClick={() => handleOpenParentReqModal(pt)}
                                  className="w-full text-left px-4 py-2 text-amber-800 font-bold hover:bg-amber-50 flex items-center space-x-2"
                                >
                                  <MessageSquareText className="w-4 h-4 text-amber-600" />
                                  <span>View Parent Request</span>
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal 1: Doctor E-Prescription Quick Issue Modal */}
      {rxModalPatient && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-lg w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Pill className="w-5 h-5 text-emerald-600" />
                <span>Issue E-Prescription ({rxModalPatient.name})</span>
              </h3>
              <button
                onClick={() => setRxModalPatient(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {rxSuccessAlert && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{rxSuccessAlert}</span>
              </div>
            )}

            <form onSubmit={handleSubmitRx} className="space-y-3.5 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Medication Name</label>
                <input
                  type="text"
                  placeholder="e.g. Melatonin Oral Drops / Omega-3 Syrup"
                  value={drugName}
                  onChange={(e) => setDrugName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Dosage</label>
                  <input
                    type="text"
                    placeholder="e.g. 1.5 mg / 5 ml"
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Frequency</label>
                  <input
                    type="text"
                    placeholder="e.g. Once daily at bedtime"
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Doctor Notes & Directions</label>
                <textarea
                  placeholder="Clinical instructions for pharmacy dispensing and caregiver guidance..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <Pill className="w-4 h-4" />
                <span>Transmit E-Rx to Pharmacy Dispensary</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: View Parent Consultation Request Modal */}
      {parentReqModalPatient && parentReqModalPatient.consultationRequest && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-md w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <MessageSquareText className="w-5 h-5 text-amber-600" />
                <span>Parent Consultation Request</span>
              </h3>
              <button
                onClick={() => setParentReqModalPatient(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-xs"
              >
                ✕
              </button>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-amber-900">
                  {parentReqModalPatient.consultationRequest.status}
                </span>
                <span className="text-[10px] text-amber-700 font-mono">
                  {parentReqModalPatient.consultationRequest.date}
                </span>
              </div>
              <p className="text-slate-700 leading-relaxed font-medium">
                {parentReqModalPatient.consultationRequest.reason}
              </p>
              <div className="pt-2 border-t border-amber-200/60 text-[11px] text-amber-800 font-bold">
                Requested by: {parentReqModalPatient.consultationRequest.requestedBy}
              </div>
            </div>

            <button
              onClick={() => {
                const pt = parentReqModalPatient;
                setParentReqModalPatient(null);
                handleStartConsultation(pt);
              }}
              className="w-full py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 transition-colors flex items-center justify-center space-x-2"
            >
              <Stethoscope className="w-4 h-4" />
              <span>Start Consultation Session Now</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
