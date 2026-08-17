"use client";

import React, { useState } from "react";
import { useApp, TherapistRecord } from "@/context/AppContext";
import {
  UserPlus,
  ShieldCheck,
  Award,
  CheckCircle2,
  Users,
  Briefcase,
  Sparkles,
} from "lucide-react";

export default function TherapistOnboardingPage() {
  const { therapists, onboardTherapist, currentPersona } = useApp();

  const [name, setName] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [discipline, setDiscipline] = useState<TherapistRecord["discipline"]>("Speech");
  const [rciNumber, setRciNumber] = useState("");
  const [experience, setExperience] = useState("");
  const [successMsg, setSuccessMsg] = useState(false);

  const handleOnboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !rciNumber.trim()) return;
    onboardTherapist(name, roleTitle || `${discipline} Specialist`, discipline, rciNumber, experience || "3 Years Experience");
    setName("");
    setRoleTitle("");
    setRciNumber("");
    setExperience("");
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-teal-700 font-bold uppercase tracking-wider mb-1">
            <UserPlus className="w-4 h-4" />
            <span>Multidisciplinary Team Credentialing Directory</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Therapist Onboarding & Clinical Roster
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Institutional RCI & BCBA Credentialing Pool • Manager: <strong className="text-slate-800 font-bold">{currentPersona.name}</strong>
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-xl text-xs text-teal-800 font-bold">
          <ShieldCheck className="w-4 h-4 text-teal-600" />
          <span>{therapists.length} Active Credentialed Specialists</span>
        </div>
      </div>

      {/* Grid: Onboarding Form & Directory Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Onboarding Input Form */}
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
            <UserPlus className="w-5 h-5 text-teal-600" />
            <span>Onboard New Clinical Specialist</span>
          </h2>

          <form onSubmit={handleOnboard} className="space-y-3.5 text-xs">
            <div>
              <label className="text-slate-600 font-bold block mb-1">Therapist Full Name</label>
              <input
                type="text"
                placeholder="e.g. Dr. Kavita Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-teal-500 font-medium"
                required
              />
            </div>

            <div>
              <label className="text-slate-600 font-bold block mb-1">Discipline Specialty</label>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value as TherapistRecord["discipline"])}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-teal-500 font-medium"
              >
                <option value="Speech">Speech & Language Pathology</option>
                <option value="Occupational Therapy">Occupational & Sensory Integration</option>
                <option value="ABA Specialist">ABA Specialist / BCBA</option>
                <option value="Neuropsychology">Neuropsychology Specialist</option>
              </select>
            </div>

            <div>
              <label className="text-slate-600 font-bold block mb-1">Clinical Designation Title</label>
              <input
                type="text"
                placeholder="e.g. Senior Speech Language Pathologist"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-teal-500 font-medium"
              />
            </div>

            <div>
              <label className="text-slate-600 font-bold block mb-1">RCI / BCBA Registration Number</label>
              <input
                type="text"
                placeholder="e.g. RCI-SLP-2026-8819"
                value={rciNumber}
                onChange={(e) => setRciNumber(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-teal-500 font-mono font-medium"
                required
              />
            </div>

            <div>
              <label className="text-slate-600 font-bold block mb-1">Experience & Background</label>
              <input
                type="text"
                placeholder="e.g. 6 Years Pediatric Autism Experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 focus:outline-none focus:border-teal-500 font-medium"
              />
            </div>

            {successMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Therapist Onboarded & Credentialed!</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl gradient-brand-btn font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-opacity pt-3"
            >
              <Sparkles className="w-4 h-4" />
              <span>Complete Onboarding</span>
            </button>
          </form>
        </div>

        {/* Directory Roster (Right 2 Cols) */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Users className="w-5 h-5 text-teal-600" />
              <span>Active Therapist Roster ({therapists.length})</span>
            </h2>
            <span className="text-xs text-slate-500 font-medium">Auto-synced with Patient EMR Assignments</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {therapists.map((th) => (
              <div key={th.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-slate-900 text-sm">{th.name}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                    {th.discipline}
                  </span>
                </div>
                <p className="text-teal-700 font-bold">{th.roleTitle}</p>
                <p className="text-slate-500 font-mono text-[11px]">{th.rciNumber}</p>
                <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-slate-600 font-medium">
                  <span>{th.experience}</span>
                  <span className="text-emerald-700 font-bold">{th.activePatientsCount} Active Patients</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
