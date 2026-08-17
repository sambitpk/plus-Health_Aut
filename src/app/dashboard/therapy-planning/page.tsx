"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  Target,
  Pill,
  Plus,
  CheckCircle2,
  TrendingUp,
  Clock,
  Sparkles,
} from "lucide-react";

export default function TherapyPlanningPage() {
  const { selectedPatient, updateGoalProgress, currentPersona } = useApp();
  const [activeDiscipline, setActiveDiscipline] = useState<string>("All");

  const disciplines = ["All", "Speech", "Occupational Therapy", "ABA Therapy", "Behavioral"];

  const filteredGoals = activeDiscipline === "All"
    ? selectedPatient.goals
    : selectedPatient.goals.filter((g) => g.discipline === activeDiscipline);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-sky-600 font-bold uppercase tracking-wider mb-1">
            <Target className="w-4 h-4" />
            <span>Personalized Therapy & SMART Goals Planning</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Individualized Care Plan & Objectives
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Active Patient: <strong className="text-teal-700 font-bold">{selectedPatient.name}</strong> • Logged in as: <strong className="text-slate-800 font-bold">{currentPersona.name}</strong>
          </p>
        </div>

        <button className="px-4 py-2 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center space-x-2 shadow-sm hover:opacity-95 transition-opacity self-start md:self-auto">
          <Plus className="w-4 h-4" />
          <span>Add New SMART Goal</span>
        </button>
      </div>

      {/* Live EMR Cross-Feed Notification Banner */}
      <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-xs flex items-center justify-between font-medium shadow-2xs">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-teal-600 shrink-0" />
          <span>
            <strong>Unified EMR Sync Active:</strong> Goal progress adjustments & session developments recorded here automatically cross-feed live into Dr. Priya Nair&apos;s Multidisciplinary EMR & Caregiver Portal.
          </span>
        </div>
        <span className="text-[10px] bg-teal-100 text-teal-800 font-bold px-2 py-0.5 rounded shrink-0">
          Live EMR Sync
        </span>
      </div>


      {/* Discipline Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-200">
        {disciplines.map((d) => (
          <button
            key={d}
            onClick={() => setActiveDiscipline(d)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeDiscipline === d
                ? "bg-teal-600 text-white shadow-2xs"
                : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* SMART Goals Grid */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-teal-600" />
          <span>Active Discipline Objectives</span>
        </h2>

        {filteredGoals.map((goal) => (
          <div
            key={goal.id}
            className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white space-y-4 hover:border-slate-300 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center space-x-3">
                <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
                  {goal.discipline}
                </span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                    goal.status === "Achieved"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-amber-50 text-amber-800 border border-amber-200"
                  }`}
                >
                  {goal.status}
                </span>
              </div>

              <div className="flex items-center space-x-2 text-xs text-slate-500 font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>Target Review: <strong className="text-slate-800">{goal.targetDate}</strong></span>
              </div>
            </div>

            <p className="text-sm font-bold text-slate-900 leading-snug">{goal.title}</p>

            {/* Interactive Progress Slider */}
            <div className="space-y-2 pt-3 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-semibold">Progress Milestone</span>
                <span className="font-extrabold text-teal-700">{goal.progress}%</span>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={goal.progress}
                  onChange={(e) => updateGoalProgress(selectedPatient.id, goal.id, parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
                {goal.progress >= 100 && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Medication & Pharmacotherapy Section */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <Pill className="w-5 h-5 text-rose-600" />
            <h2 className="text-base font-bold text-slate-900">
              Pharmacotherapy & Medication Management
            </h2>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-rose-50 text-rose-800 font-bold border border-rose-200">
            Medication if Required
          </span>
        </div>

        {selectedPatient.medications.length > 0 ? (
          <div className="space-y-3">
            {selectedPatient.medications.map((med) => (
              <div
                key={med.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <span className="font-extrabold text-slate-900 text-sm block">{med.drugName} ({med.dosage})</span>
                  <p className="text-teal-700 font-bold mt-0.5">Frequency: {med.frequency}</p>
                  <p className="text-slate-600 mt-1 font-medium">{med.notes}</p>
                </div>
                <div className="text-[11px] text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shrink-0 font-medium shadow-2xs">
                  Prescribed by: <strong className="text-slate-900 font-bold">{med.prescribedBy}</strong>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500 italic">No active medications prescribed for {selectedPatient.name}.</p>
        )}
      </div>
    </div>
  );
}

