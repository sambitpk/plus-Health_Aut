"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import {
  Building2,
  TrendingUp,
  Award,
  Users,
  ShieldCheck,
  BarChart2,
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";

const BENCHMARK_DATA = [
  { domain: "Speech & Comm", Baseline: 35, PostTherapy: 78 },
  { domain: "Social Interaction", Baseline: 28, PostTherapy: 65 },
  { domain: "Adaptive Behavior", Baseline: 42, PostTherapy: 82 },
  { domain: "Sensory Regulation", Baseline: 30, PostTherapy: 72 },
  { domain: "School Readiness", Baseline: 22, PostTherapy: 68 },
];

export default function RegistryPage() {
  const { currentPersona } = useApp();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-teal-700 font-bold uppercase tracking-wider mb-1">
            <Building2 className="w-4 h-4" />
            <span>Centralized Autism Registry & Outcome Benchmarking</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Institutional Research & Longitudinal Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Institutional Data Pool • Viewing as: <strong className="text-slate-800 font-bold">{currentPersona.name}</strong>
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-xl text-xs text-teal-800 font-bold">
          <ShieldCheck className="w-4 h-4 text-teal-600" />
          <span>Research-Ready Registry Active</span>
        </div>
      </div>

      {/* Cohort KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white">
          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1">Total Registry Cohort</span>
          <div className="text-3xl font-extrabold text-slate-900">142 <span className="text-xs font-normal text-slate-400">Children</span></div>
          <p className="text-[11px] text-teal-700 font-bold mt-1 flex items-center space-x-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+24 Registered this Quarter</span>
          </p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white">
          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1">Avg Age of Diagnosis</span>
          <div className="text-3xl font-extrabold text-teal-700">2.4 <span className="text-xs font-normal text-slate-400">Years</span></div>
          <p className="text-[11px] text-slate-500 mt-1 font-medium">Reduced from 4.1 yrs via early screening</p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white">
          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1">Goal Attainment Score</span>
          <div className="text-3xl font-extrabold text-emerald-700">76%</div>
          <p className="text-[11px] text-slate-500 mt-1 font-medium">SMART goals achieved on time</p>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white">
          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block mb-1">Package Retention Rate</span>
          <div className="text-3xl font-extrabold text-sky-700">89%</div>
          <p className="text-[11px] text-slate-500 mt-1 font-medium">Continued therapy adherence</p>
        </div>
      </div>

      {/* Outcome Benchmarking Bar Chart */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <BarChart2 className="w-5 h-5 text-teal-600" />
              <span>Cohort Outcome Improvement Scores (Baseline vs Post-Intervention)</span>
            </h2>
            <p className="text-xs text-slate-500">Standardized developmental assessment score growth across 6 months of therapy</p>
          </div>
        </div>

        <div className="h-80 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={BENCHMARK_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="domain" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
              <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", borderRadius: "12px", fontSize: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }} />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar dataKey="Baseline" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="PostTherapy" fill="#00B39B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

