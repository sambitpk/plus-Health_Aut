"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  LineChart as LineChartIcon,
  Plus,
  Minus,
  CheckCircle2,
  XCircle,
  Activity,
  Award,
  Sparkles,
  Zap,
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function ABALoggerPage() {
  const { selectedPatient, logABATrial, currentPersona } = useApp();
  const [selectedSkill, setSelectedSkill] = useState<string>("Receptive Object Identification");
  const [promptLevel, setPromptLevel] = useState<string>("Independent");
  const [trialFeedback, setTrialFeedback] = useState<string | null>(null);

  // ABC Behavior state
  const [antecedent, setAntecedent] = useState<string>("Transition from play to work table");
  const [behavior, setBehavior] = useState<string>("Vocal protest & floor flop (30 secs)");
  const [consequence, setConsequence] = useState<string>("Differential reinforcement & token visual schedule");

  const handleLog = (isSuccess: boolean) => {
    logABATrial(selectedPatient.id, selectedSkill, isSuccess);
    setTrialFeedback(isSuccess ? "Trial Recorded: SUCCESS (+)" : "Trial Recorded: PROMPTED / INCORRECT (-)");
    setTimeout(() => setTrialFeedback(null), 2500);
  };

  const currentTrials = selectedPatient.abaTrials;
  const latestTrial = currentTrials[currentTrials.length - 1];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-indigo-600 font-bold uppercase tracking-wider mb-1">
            <LineChartIcon className="w-4 h-4" />
            <span>Paperless Digital ABA Platform</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Real-Time Trial-by-Trial Data Logger
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Active Patient: <strong className="text-teal-700 font-bold">{selectedPatient.name}</strong> • BCBA/Therapist: <strong className="text-slate-800 font-bold">{currentPersona.name}</strong>
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-200 text-xs font-mono font-bold text-indigo-800">
          <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
          <span>Session Status: Active Live Logging</span>
        </div>
      </div>

      {/* Main Grid: Logger & Live Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Interactive Trial Logger Card */}
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Zap className="w-5 h-5 text-indigo-600" />
                <span>Trial Counter & Prompt Selector</span>
              </h2>
              <span className="text-xs text-teal-700 font-mono font-bold bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-200">
                Total Trials Today: {latestTrial?.trialCount || 0}
              </span>
            </div>

            {/* Target Skill Selector */}
            <div>
              <label className="text-xs text-slate-600 font-bold block mb-1.5">
                Target Skill / Program Target
              </label>
              <select
                value={selectedSkill}
                onChange={(e) => setSelectedSkill(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 px-3 py-2.5 focus:outline-none focus:border-teal-500 focus:bg-white font-medium"
              >
                <option value="Receptive Object Identification">Receptive Object Identification (Cards)</option>
                <option value="Eye Contact Initiation">Eye Contact Initiation on Name Call</option>
                <option value="Verbal Sound Imitation">Verbal Sound Imitation (/ah/, /oo/)</option>
                <option value="Expressive Requesting">Expressive Requesting via PECS Card</option>
              </select>
            </div>

            {/* Prompt Hierarchy selector */}
            <div>
              <label className="text-xs text-slate-600 font-bold block mb-1.5">
                Prompt Hierarchy Level
              </label>
              <div className="grid grid-cols-2 gap-2">
                {["Independent", "Gestural Prompt", "Verbal Prompt", "Full Physical"].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setPromptLevel(lvl)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                      promptLevel === lvl
                        ? "bg-teal-50 text-teal-800 border border-teal-200 shadow-2xs"
                        : "bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Trial Buttons */}
            <div className="pt-2">
              <label className="text-xs text-slate-500 font-bold block mb-2 text-center uppercase tracking-wider">
                Tap to Record Trial Response
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleLog(true)}
                  className="py-5 rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-600 text-white font-extrabold text-sm flex flex-col items-center justify-center space-y-1 shadow-md shadow-teal-600/20 hover:scale-[1.02] transition-transform"
                >
                  <Plus className="w-7 h-7 stroke-[3]" />
                  <span>SUCCESS (+)</span>
                  <span className="text-[10px] font-semibold opacity-90">Correct Response</span>
                </button>

                <button
                  onClick={() => handleLog(false)}
                  className="py-5 rounded-2xl bg-gradient-to-br from-rose-600 to-rose-700 text-white font-extrabold text-sm flex flex-col items-center justify-center space-y-1 shadow-md shadow-rose-600/20 hover:scale-[1.02] transition-transform"
                >
                  <Minus className="w-7 h-7 stroke-[3]" />
                  <span>INCORRECT (-)</span>
                  <span className="text-[10px] font-semibold opacity-90">Prompted / Error</span>
                </button>
              </div>
            </div>

            {trialFeedback && (
              <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-center text-xs font-extrabold text-teal-800 animate-pulse">
                {trialFeedback}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500 font-medium">Current Session Success Rate:</span>
            <span className="text-lg font-extrabold text-emerald-700">
              {latestTrial?.successRate || 0}%
            </span>
          </div>
        </div>

        {/* Right Column: Live Recharts Skill Mastery Graph */}
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <Award className="w-5 h-5 text-teal-600" />
                  <span>Skill Acquisition & Mastery Graph</span>
                </h2>
                <p className="text-xs text-slate-500">Calculated over historical therapy sessions</p>
              </div>

              <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                Mastery Goal: 85%
              </span>
            </div>

            <div className="h-64 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentTrials}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} unit="%" domain={[0, 100]} />
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", borderRadius: "12px", fontSize: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }} />
                  <Area type="monotone" dataKey="successRate" stroke="#00B39B" strokeWidth={3} fill="#00B39B" fillOpacity={0.15} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
            <span>Target: {selectedSkill}</span>
            <span className="text-teal-700 font-bold">Automatic Graph Plotting Enabled</span>
          </div>
        </div>
      </div>

      {/* ABC Behavior Analysis Section */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
          <Activity className="w-5 h-5 text-amber-600" />
          <span>ABC (Antecedent - Behavior - Consequence) Analysis</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="font-extrabold text-amber-800 block uppercase tracking-wider text-[10px]">
              A - Antecedent (Trigger)
            </span>
            <textarea
              value={antecedent}
              onChange={(e) => setAntecedent(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-slate-800 focus:outline-none focus:border-amber-500 text-xs leading-relaxed"
              rows={3}
            />
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="font-extrabold text-rose-800 block uppercase tracking-wider text-[10px]">
              B - Behavior (Observed)
            </span>
            <textarea
              value={behavior}
              onChange={(e) => setBehavior(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-slate-800 focus:outline-none focus:border-rose-500 text-xs leading-relaxed"
              rows={3}
            />
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="font-extrabold text-teal-800 block uppercase tracking-wider text-[10px]">
              C - Consequence (Reinforcement)
            </span>
            <textarea
              value={consequence}
              onChange={(e) => setConsequence(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-slate-800 focus:outline-none focus:border-teal-500 text-xs leading-relaxed"
              rows={3}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

