"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  Activity,
  CheckCircle2,
  Clock,
  ShieldCheck,
  TrendingUp,
  FileText,
  Plus,
  Brain,
  Ear,
  Dumbbell,
  Sparkles,
  AlertCircle,
  Stethoscope,
} from "lucide-react";

export default function MultiDisciplineRehabPage() {
  const { selectedPatient, currentPersona, currentCentre, addRehabEvaluation } = useApp();

  const [showEvalModal, setShowEvalModal] = useState(false);
  const [evalStream, setEvalStream] = useState<
    "Cerebral Palsy Physiotherapy" | "ADHD Behavioral Scale" | "Speech & Audiology" | "Sensory OT"
  >("Cerebral Palsy Physiotherapy");

  const [scoreOrLevel, setScoreOrLevel] = useState("GMFCS Level II (Walks with Limitations)");
  const [findings, setFindings] = useState("Slight hamstring tightness. Mild scissoring gait pattern during acceleration.");
  const [notes, setNotes] = useState("Prescribed 4x/week active gait training and dynamic ankle-foot orthosis (AFO) fitting.");

  const [successAlert, setSuccessAlert] = useState<string | null>(null);

  const evaluations = selectedPatient.rehabEvaluations || [
    {
      id: "eval-1",
      date: "2026-08-10",
      stream: "Cerebral Palsy Physiotherapy" as const,
      evaluator: "Dr. Ananya Sharma (PT)",
      findings: "Gait analysis shows GMFCS Level II. Moderate hip adductor tightness.",
      scoreOrLevel: "GMFCS Level II",
      notes: "Initiated lower limb stretching and posture correction exercise protocol.",
    },
    {
      id: "eval-2",
      date: "2026-08-02",
      stream: "ADHD Behavioral Scale" as const,
      evaluator: "Dr. Priya Nair (Pediatrician)",
      findings: "Vanderbilt ADHD Rating Scale indicates mild inattention in structured tasks.",
      scoreOrLevel: "Vanderbilt Score 14/24",
      notes: "Recommended sensory break timers every 15 minutes during school hours.",
    },
    {
      id: "eval-3",
      date: "2026-07-20",
      stream: "Speech & Audiology" as const,
      evaluator: "Rahul Verma (SLP)",
      findings: "Pure Tone Audiometry within normal limits (15 dB HL bilaterally). Phonological speech clarity at 65%.",
      scoreOrLevel: "Audiometry: Normal (15 dB)",
      notes: "Targeting bilabial consonant production /p/, /b/, /m/ in speech sessions.",
    },
  ];

  const handleCreateEval = (e: React.FormEvent) => {
    e.preventDefault();
    if (!findings.trim()) return;

    addRehabEvaluation(selectedPatient.id, {
      stream: evalStream,
      evaluator: `${currentPersona.name} (${currentPersona.roleTitle})`,
      findings,
      scoreOrLevel,
      notes,
    });

    setShowEvalModal(false);
    setSuccessAlert(`Multi-Discipline Evaluation logged successfully under ${evalStream}!`);
    setTimeout(() => setSuccessAlert(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-amber-700 font-bold uppercase tracking-wider mb-1">
            <Activity className="w-4 h-4 text-amber-600" />
            <span>Multi-Discipline Rehabilitation Workstation</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Integrated Child & Neuro Rehabilitation Evaluation
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Rehab Facility: <strong className="text-teal-700 font-bold">{currentCentre.name}</strong> • Patient: <strong className="text-slate-800 font-bold">{selectedPatient.name}</strong> (UHID: {selectedPatient.uhid})
          </p>
        </div>

        <button
          onClick={() => setShowEvalModal(true)}
          className="px-4 py-2.5 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center space-x-2 shadow-sm hover:opacity-95 transition-opacity shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Log Multi-Discipline Evaluation</span>
        </button>
      </div>

      {successAlert && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 animate-pulse">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successAlert}</span>
        </div>
      )}

      {/* 4 Multi-Discipline Rehab Stream Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stream 1: Cerebral Palsy & Physiotherapy */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white space-y-3">
          <div className="flex items-center justify-between">
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-800">
              <Dumbbell className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
              Physiotherapy
            </span>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">Cerebral Palsy & Motor Scale</h3>
            <p className="text-xs text-slate-500 mt-0.5">GMFCS Level I-V evaluation, ROM stretching & gait stability</p>
          </div>
          <div className="pt-2 border-t border-slate-100 text-xs flex justify-between font-bold text-slate-700">
            <span>Latest Level:</span>
            <span className="text-amber-800 font-mono">GMFCS Level II</span>
          </div>
        </div>

        {/* Stream 2: ADHD & Behavior Rating Scale */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white space-y-3">
          <div className="flex items-center justify-between">
            <div className="p-2.5 rounded-xl bg-purple-50 text-purple-800">
              <Brain className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-100 text-purple-900 border border-purple-200">
              ADHD Behavior
            </span>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">ADHD & Impulse Tracker</h3>
            <p className="text-xs text-slate-500 mt-0.5">Vanderbilt Assessment scale, attention span & hyper-activity</p>
          </div>
          <div className="pt-2 border-t border-slate-100 text-xs flex justify-between font-bold text-slate-700">
            <span>Vanderbilt Score:</span>
            <span className="text-purple-800 font-mono">14 / 24</span>
          </div>
        </div>

        {/* Stream 3: Speech & Audiology */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white space-y-3">
          <div className="flex items-center justify-between">
            <div className="p-2.5 rounded-xl bg-sky-50 text-sky-800">
              <Ear className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-100 text-sky-900 border border-sky-200">
              Audiology
            </span>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">Speech & Audiology Evaluation</h3>
            <p className="text-xs text-slate-500 mt-0.5">Pure Tone Audiometry (dB HL) & phonological clarity scoring</p>
          </div>
          <div className="pt-2 border-t border-slate-100 text-xs flex justify-between font-bold text-slate-700">
            <span>Hearing Threshold:</span>
            <span className="text-sky-800 font-mono">15 dB (Normal)</span>
          </div>
        </div>

        {/* Stream 4: Sensory Integration OT */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white space-y-3">
          <div className="flex items-center justify-between">
            <div className="p-2.5 rounded-xl bg-teal-50 text-teal-800">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-900 border border-teal-200">
              Sensory OT
            </span>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">Sensory Integration OT</h3>
            <p className="text-xs text-slate-500 mt-0.5">Vestibular, proprioceptive & tactile desensitization profile</p>
          </div>
          <div className="pt-2 border-t border-slate-100 text-xs flex justify-between font-bold text-slate-700">
            <span>Tactile Score:</span>
            <span className="text-teal-800 font-mono">Moderate Seeking</span>
          </div>
        </div>
      </div>

      {/* Main Content: Evaluation Timeline Log */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <Stethoscope className="w-5 h-5 text-amber-600" />
            <span>Multi-Discipline Clinical Evaluation Log ({evaluations.length})</span>
          </h2>
          <span className="text-xs font-bold text-slate-500">Cross-Disciplinary Record</span>
        </div>

        <div className="space-y-4">
          {evaluations.map((ev) => (
            <div
              key={ev.id}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-slate-900 text-sm">{ev.stream}</span>
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px]">
                    {ev.scoreOrLevel}
                  </span>
                </div>
                <div className="text-slate-500 font-mono text-[11px]">
                  Evaluator: <strong className="text-slate-800 font-bold">{ev.evaluator}</strong> • Date: {ev.date}
                </div>
              </div>

              <div>
                <span className="font-bold text-slate-700 block mb-0.5">Clinical Findings & Assessment:</span>
                <p className="text-slate-800 font-medium leading-relaxed bg-white p-3 rounded-xl border border-slate-200/80">
                  {ev.findings}
                </p>
              </div>

              <div>
                <span className="font-bold text-teal-800 block mb-0.5">Rehabilitation Plan & Next Steps:</span>
                <p className="text-slate-600 font-medium">{ev.notes}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal: Log New Multi-Discipline Evaluation */}
      {showEvalModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-md w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Activity className="w-5 h-5 text-amber-600" />
                <span>Log Multi-Discipline Evaluation</span>
              </h3>
              <button onClick={() => setShowEvalModal(false)} className="text-slate-400 font-bold text-xs">✕</button>
            </div>

            <form onSubmit={handleCreateEval} className="space-y-3.5 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Rehabilitation Stream</label>
                <select
                  value={evalStream}
                  onChange={(e) => setEvalStream(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900"
                >
                  <option value="Cerebral Palsy Physiotherapy">Cerebral Palsy Physiotherapy (GMFCS)</option>
                  <option value="ADHD Behavioral Scale">ADHD & Impulse Rating Scale</option>
                  <option value="Speech & Audiology">Speech & Hearing Audiology</option>
                  <option value="Sensory OT">Sensory Integration Occupational Profile</option>
                </select>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Score / Scale / Level</label>
                <input
                  type="text"
                  placeholder="e.g. GMFCS Level II / Vanderbilt 14/24"
                  value={scoreOrLevel}
                  onChange={(e) => setScoreOrLevel(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold font-mono"
                  required
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Clinical Findings & Physical Observations</label>
                <textarea
                  rows={3}
                  value={findings}
                  onChange={(e) => setFindings(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                  required
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Rehabilitation Plan & Exercises</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <Plus className="w-4 h-4" />
                <span>Save Evaluation to Unified EMR</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
