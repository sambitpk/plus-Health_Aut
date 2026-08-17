"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import {
  SearchCheck,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  RotateCcw,
  Sparkles,
  ArrowRight,
} from "lucide-react";

interface Question {
  id: number;
  text: string;
  failAnswer: "YES" | "NO"; // answer that indicates risk
}

const MCHAT_QUESTIONS: Question[] = [
  { id: 1, text: "If you point at something across the room, does your child look at it?", failAnswer: "NO" },
  { id: 2, text: "Have you ever wondered if your child might be deaf?", failAnswer: "YES" },
  { id: 3, text: "Does your child play pretend or make-believe? (e.g. pretend to drink from toy cup)", failAnswer: "NO" },
  { id: 4, text: "Does your child like climbing on things? (e.g. furniture, playground equipment)", failAnswer: "NO" },
  { id: 5, text: "Does your child make unusual finger movements near his/her eyes?", failAnswer: "YES" },
  { id: 6, text: "Does your child point with one finger to ask for something or to get help?", failAnswer: "NO" },
  { id: 7, text: "Does your child point with one finger to show you something interesting?", failAnswer: "NO" },
  { id: 8, text: "Is your child interested in other children? (e.g. watches or smiles at them)", failAnswer: "NO" },
  { id: 9, text: "Does your child show you things by bringing them to you or holding them up?", failAnswer: "NO" },
  { id: 10, text: "Does your child respond when you call his/her name? (e.g. looks up or turns head)", failAnswer: "NO" },
];

export default function ScreeningPage() {
  const { selectedPatient, currentPersona } = useApp();
  const [answers, setAnswers] = useState<Record<number, "YES" | "NO">>({
    1: "NO",
    2: "NO",
    3: "NO",
    4: "YES",
    5: "YES",
    6: "NO",
    7: "NO",
    8: "NO",
    9: "NO",
    10: "NO",
  });

  const [activeTool, setActiveTool] = useState<"M-CHAT" | "CARS" | "MILESTONES">("M-CHAT");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSelectAnswer = (qId: number, val: "YES" | "NO") => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
    setIsSubmitted(false);
  };

  const failedCount = MCHAT_QUESTIONS.reduce((acc, q) => {
    return answers[q.id] === q.failAnswer ? acc + 1 : acc;
  }, 0);

  let riskLevel: "Low Risk" | "Moderate Risk" | "High Risk" = "Low Risk";
  let riskColor = "text-emerald-700 border-emerald-200 bg-emerald-50";
  let actionAdvice = "Routine developmental surveillance recommended at next well-child visit.";

  if (failedCount >= 8) {
    riskLevel = "High Risk";
    riskColor = "text-rose-700 border-rose-200 bg-rose-50";
    actionAdvice = "Immediate multidisciplinary evaluation required. Refer for Speech, OT, and Pediatric Neurology Assessment.";
  } else if (failedCount >= 3) {
    riskLevel = "Moderate Risk";
    riskColor = "text-amber-800 border-amber-200 bg-amber-50";
    actionAdvice = "Administer M-CHAT-R/F Follow-up Interview to clarify specific risk items.";
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-rose-600 font-bold uppercase tracking-wider mb-1">
            <SearchCheck className="w-4 h-4" />
            <span>Early Detection & Standardized Screening</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Automated Clinical Screening Engine
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Active Patient: <strong className="text-teal-700 font-bold">{selectedPatient.name}</strong> ({selectedPatient.age}) • Assessor: <strong className="text-slate-800 font-bold">{currentPersona.name}</strong>
          </p>
        </div>

        {/* Tool selector */}
        <div className="flex items-center space-x-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          {(["M-CHAT", "CARS", "MILESTONES"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setActiveTool(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTool === t
                  ? "bg-teal-600 text-white shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {t === "M-CHAT" ? "M-CHAT-R/F" : t === "CARS" ? "CARS-2" : "Milestones"}
            </button>
          ))}
        </div>
      </div>

      {/* Calculator Summary Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Total Failed Items</span>
            <div className="text-3xl font-extrabold text-slate-900 mt-1">
              {failedCount} <span className="text-xs font-normal text-slate-400">/ 10</span>
            </div>
          </div>
          <FileCheck className="w-8 h-8 text-teal-600" />
        </div>

        <div className={`glass-card rounded-2xl p-5 border ${riskColor} flex items-center justify-between`}>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider block">Screening Risk Category</span>
            <div className="text-2xl font-extrabold mt-1 flex items-center space-x-2">
              <span>{riskLevel}</span>
            </div>
          </div>
          <AlertTriangle className="w-8 h-8 shrink-0" />
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white flex flex-col justify-between">
          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Automated Clinical Trigger</span>
          <p className="text-xs text-slate-700 font-medium mt-1 leading-relaxed">{actionAdvice}</p>
        </div>
      </div>

      {/* Interactive Questionnaire Table */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>M-CHAT-R Checklist Items</span>
            </h2>
            <p className="text-xs text-slate-500">Select Yes or No for each behavioral screening statement</p>
          </div>

          <button
            onClick={() => {
              setAnswers({});
              setIsSubmitted(false);
            }}
            className="flex items-center space-x-1.5 text-xs text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Checklist</span>
          </button>
        </div>

        <div className="space-y-3">
          {MCHAT_QUESTIONS.map((q) => {
            const isRisk = answers[q.id] === q.failAnswer;
            return (
              <div
                key={q.id}
                className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isRisk ? "bg-rose-50/70 border-rose-200" : "bg-slate-50/70 border-slate-200/80"
                }`}
              >
                <div className="flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-white text-teal-700 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 border border-slate-200 shadow-2xs">
                    {q.id}
                  </span>
                  <div>
                    <p className="text-xs md:text-sm font-semibold text-slate-800">{q.text}</p>
                    {isRisk && (
                      <span className="text-[10px] text-rose-700 font-bold flex items-center space-x-1 mt-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Risk Flagged Response</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => handleSelectAnswer(q.id, "YES")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      answers[q.id] === "YES"
                        ? q.failAnswer === "YES"
                          ? "bg-rose-600 text-white shadow-2xs"
                          : "bg-teal-600 text-white shadow-2xs"
                        : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    YES
                  </button>
                  <button
                    onClick={() => handleSelectAnswer(q.id, "NO")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      answers[q.id] === "NO"
                        ? q.failAnswer === "NO"
                          ? "bg-rose-600 text-white shadow-2xs"
                          : "bg-teal-600 text-white shadow-2xs"
                        : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    NO
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Submit & Clinical Action */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            {isSubmitted ? (
              <span className="text-emerald-700 font-bold flex items-center space-x-1.5 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
                <CheckCircle2 className="w-4 h-4" />
                <span>Screening Record saved to {selectedPatient.name}&apos;s EMR Longitudinal Record!</span>
              </span>
            ) : (
              <span>Scores are automatically updated in real-time. Click to commit to patient record.</span>
            )}
          </div>

          <button
            onClick={() => setIsSubmitted(true)}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl gradient-brand-btn font-bold text-xs flex items-center justify-center space-x-2 hover:opacity-95 transition-opacity shadow-sm"
          >
            <span>Commit Screening to EMR</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

