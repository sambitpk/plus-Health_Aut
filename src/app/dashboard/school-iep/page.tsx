"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  GraduationCap,
  Plus,
  Send,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Calendar,
} from "lucide-react";

export default function SchoolIEPPage() {
  const { selectedPatient, addSchoolFeedback, currentPersona } = useApp();
  const [feedbackInput, setFeedbackInput] = useState<string>("");
  const [isSent, setIsSent] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackInput.trim()) return;
    addSchoolFeedback(selectedPatient.id, feedbackInput);
    setFeedbackInput("");
    setIsSent(true);
    setTimeout(() => setIsSent(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-amber-700 font-bold uppercase tracking-wider mb-1">
            <GraduationCap className="w-4 h-4 text-amber-600" />
            <span>School & Educator Collaboration Portal</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Individualized Education Plan (IEP) & Classroom Logs
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Student: <strong className="text-teal-700 font-bold">{selectedPatient.name}</strong> • Active User: <strong className="text-slate-800 font-bold">{currentPersona.name}</strong>
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl text-xs text-amber-900 font-bold">
          <span>School: DPS Primary (Inclusive Wing)</span>
        </div>
      </div>

      {/* Shared IEP Targets */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
          <Sparkles className="w-5 h-5 text-amber-600" />
          <span>Shared School IEP Accommodation Goals</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="font-bold text-amber-900 text-xs block mb-1">Classroom Circle Time Participation</span>
            <p className="text-slate-700 leading-relaxed font-medium">
              Use visual schedule cards 5 mins before activity transition. Provide wobble cushion during carpet time.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="font-bold text-amber-900 text-xs block mb-1">Peer Interaction during Recess</span>
            <p className="text-slate-700 leading-relaxed font-medium">
              Special Educator facilitates turn-taking game (passing ball) with 2 neurotypical peers for 10 minutes.
            </p>
          </div>
        </div>
      </div>

      {/* Log Classroom Observation Input & Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
            <MessageSquare className="w-5 h-5 text-teal-600" />
            <span>Log Classroom Observation / Teacher Feedback</span>
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-slate-600 font-bold block mb-1.5">
                Classroom Note / Behavioral Observation
              </label>
              <textarea
                value={feedbackInput}
                onChange={(e) => setFeedbackInput(e.target.value)}
                placeholder="Enter classroom observation notes, transition successes, or peer interaction updates..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white leading-relaxed"
                rows={4}
              />
            </div>

            {isSent && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>School observation note saved to patient record!</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl gradient-brand-btn font-bold text-xs flex items-center justify-center space-x-2 hover:opacity-95 transition-opacity shadow-sm"
            >
              <Send className="w-4 h-4" />
              <span>Submit Teacher Note</span>
            </button>
          </form>
        </div>

        {/* School Feedback Feed */}
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
            Classroom Log Feed ({selectedPatient.schoolFeedback.length})
          </h2>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {selectedPatient.schoolFeedback.map((fb, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-slate-500 mb-1">
                  <span className="font-bold text-slate-900">{fb.teacher}</span>
                  <span className="text-[10px] flex items-center space-x-1 font-medium">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{fb.date}</span>
                  </span>
                </div>
                <p className="text-slate-700 leading-relaxed font-medium">{fb.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

