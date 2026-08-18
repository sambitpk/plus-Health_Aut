"use client";

import React, { useState } from "react";
import { useApp, ClinicalNote } from "@/context/AppContext";
import {
  FileSpreadsheet,
  Brain,
  HeartPulse,
  Activity,
  Baby,
  Stethoscope,
  BookOpen,
  Tag,
  ShieldCheck,
  CheckCircle2,
  Plus,
  Calendar,
  FileText,
  User,
  Sparkles,
} from "lucide-react";

export default function MultidisciplinaryEMRPage() {
  const { selectedPatient, addClinicalNote, currentPersona, recommendPackageAdvice } = useApp();
  const [activeTab, setActiveTab] = useState<
    "summary" | "notes" | "rehab" | "speech" | "ot" | "neuropsych" | "neurology" | "icd11"
  >("summary");

  const rehabEvals = selectedPatient.rehabEvaluations || [];


  // Modal State for New Consultation Note Entry
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [consultationType, setConsultationType] = useState<
    ClinicalNote["consultationType"]
  >("Progress Follow-Up");
  const [subjectiveObs, setSubjectiveObs] = useState("");
  const [objectiveFindings, setObjectiveFindings] = useState("");
  const [dsm5Code, setDsm5Code] = useState(selectedPatient.dsm5Code);
  const [icd11Code, setIcd11Code] = useState(selectedPatient.icd11Code);
  const [plan, setPlan] = useState("");
  
  // Doctor Care Package Recommendation state
  const [includePackageAdvice, setIncludePackageAdvice] = useState(false);
  const [advPackageName, setAdvPackageName] = useState("Comprehensive Multidisciplinary Care Plan (36 Sessions)");
  const [advPackagePrice, setAdvPackagePrice] = useState(65000);
  const [advPackageNotes, setAdvPackageNotes] = useState("Doctor recommends 36-session longitudinal plan: Speech (12), OT (12), ABA (10), School Visit (2).");

  const [successAlert, setSuccessAlert] = useState<string | null>(null);

  const handleSubmitClinicalNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subjectiveObs.trim() && !objectiveFindings.trim()) return;

    addClinicalNote(selectedPatient.id, {
      consultationType,
      subjectiveObs: subjectiveObs || "Caregiver reports steady progress with sensory regulation routines.",
      objectiveFindings: objectiveFindings || "Clinician observed improved eye contact (3/5 trials) and responsive joint attention.",
      dsm5Code: dsm5Code || selectedPatient.dsm5Code,
      icd11Code: icd11Code || selectedPatient.icd11Code,
      plan: plan || "Continue Speech Therapy (2x/week) and Occupational Therapy (2x/week). Review in 30 days.",
    });

    if (includePackageAdvice) {
      recommendPackageAdvice(
        selectedPatient.id,
        advPackageName,
        [
          { discipline: "Speech", totalVisits: 12, usedVisits: 0, assignedTherapist: "Rahul Verma (SLP)" },
          { discipline: "Occupational Therapy", totalVisits: 12, usedVisits: 0, assignedTherapist: "Sunita Deshmukh (OT)" },
          { discipline: "ABA Therapy", totalVisits: 10, usedVisits: 0, assignedTherapist: "Ankit Mehta (BCBA)" },
          { discipline: "School Visit", totalVisits: 2, usedVisits: 0, assignedTherapist: "Sunita Rao (Special Educator)" },
        ],
        advPackagePrice,
        advPackageNotes
      );
    }

    setSuccessAlert("Clinical Consultation Note & Care Package Recommendation saved!");
    setSubjectiveObs("");
    setObjectiveFindings("");
    setPlan("");
    setTimeout(() => {
      setSuccessAlert(null);
      setShowNoteModal(false);
      setActiveTab("notes");
    }, 2000);
  };


  const notesList = selectedPatient.clinicalNotes || [
    {
      id: "cn-baseline",
      date: "2026-07-20",
      doctorName: "Dr. Priya Nair",
      consultationType: "Baseline Assessment" as const,
      subjectiveObs: "Mother Meera Sharma reports delayed speech onset, poor eye contact during name call, and tactile aversion to sticky finger paint.",
      objectiveFindings: "M-CHAT score 8/20 (High Risk). CARS-2 score 36.5. Speech evaluation shows receptive language age of 2y 4m and expressive language age of 1y 8m.",
      dsm5Code: selectedPatient.dsm5Code,
      icd11Code: selectedPatient.icd11Code,
      plan: "Initiate 36-session Longitudinal Care Plan: Speech Therapy (12 visits), OT (12 visits), ABA Therapy (10 visits), School Visit (2 visits). Prescribe Melatonin 1.5mg drops for bedtime restlessness.",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Patient EMR Banner Header */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <img
            src={selectedPatient.photo}
            alt={selectedPatient.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-teal-500 shadow-sm"
          />
          <div>
            <div className="flex items-center space-x-2 text-xs text-teal-700 font-bold uppercase tracking-wider mb-0.5">
              <FileSpreadsheet className="w-4 h-4" />
              <span>Unified Multidisciplinary EMR Record</span>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              {selectedPatient.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500 font-medium">
              <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-700 border border-slate-200">
                UHID: {selectedPatient.uhid}
              </span>
              <span className="font-mono bg-teal-50 px-2 py-0.5 rounded text-teal-800 border border-teal-200 font-bold">
                ABHA: {selectedPatient.abhaId}
              </span>
              <span>
                {selectedPatient.age} • {selectedPatient.gender}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowNoteModal(true)}
            className="px-4 py-2.5 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            <span>Add Consultation EMR Entry</span>
          </button>
        </div>
      </div>

      {/* Multidisciplinary EMR Tabs Header */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-200">
        {[
          { id: "summary", label: "Pediatric Baseline & History", icon: Baby },
          { id: "notes", label: `Doctor Consultation Notes (${notesList.length})`, icon: FileText },
          { id: "rehab", label: `Multi-Discipline Rehab (${rehabEvals.length})`, icon: Activity },
          { id: "speech", label: "Speech & Language", icon: HeartPulse },
          { id: "ot", label: "Occupational & Sensory", icon: Activity },
          { id: "neuropsych", label: "Neuropsychological", icon: Brain },
          { id: "neurology", label: "Neurological Eval", icon: Stethoscope },
          { id: "icd11", label: "DSM-5 & ICD-11 Codification", icon: Tag },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? "bg-teal-600 text-white shadow-2xs"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Pediatric & Baseline History */}
      {activeTab === "summary" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
              <Baby className="w-5 h-5 text-teal-600" />
              <span>Birth & NICU History Baseline</span>
            </h2>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="text-slate-500 font-semibold block mb-1">Gestational Age</span>
                <span className="font-extrabold text-slate-800">38 Weeks (Full Term)</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="text-slate-500 font-semibold block mb-1">Birth Weight</span>
                <span className="font-extrabold text-slate-800">3.1 kg</span>
              </div>
              <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200">
                <span className="text-amber-800 font-bold block mb-1">NICU Stay</span>
                <span className="font-extrabold text-amber-900">Yes (3 days for hyperbilirubinemia)</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <span className="text-slate-500 font-semibold block mb-1">APGAR Score</span>
                <span className="font-extrabold text-slate-800">8 / 9</span>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
              <BookOpen className="w-5 h-5 text-teal-600" />
              <span>Developmental Milestones Timeline</span>
            </h2>
            <div className="space-y-3 text-xs">
              <div className="flex items-start justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <span className="font-bold text-slate-800">Social Smile</span>
                  <p className="text-[11px] text-slate-500">Achieved at 3 months</p>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="flex items-start justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <span className="font-bold text-slate-800">Independent Walking</span>
                  <p className="text-[11px] text-slate-500">Achieved at 14 months</p>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="flex items-start justify-between p-3.5 rounded-xl bg-rose-50 border border-rose-200">
                <div>
                  <span className="font-bold text-rose-800">Single Words & Eye Contact</span>
                  <p className="text-[11px] text-rose-600">Delayed (Regression noticed at 20 months)</p>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">Delayed</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Multi-Discipline Rehab Evaluations */}
      {activeTab === "rehab" && (
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Activity className="w-5 h-5 text-amber-600" />
                <span>Multi-Discipline Rehab Evaluation Records ({rehabEvals.length})</span>
              </h2>
              <p className="text-xs text-slate-500">
                Specialized Cerebral Palsy GMFCS scales, ADHD Vanderbilt scores, and Audiology tests
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {rehabEvals.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-2">
                <Activity className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-xs font-bold text-slate-600">No multi-discipline evaluations logged for this child yet.</p>
                <p className="text-[11px] text-slate-400">Log new CP Physio, Speech Audiology, or ADHD scale entries from the Rehab Workstation.</p>
              </div>
            ) : (
              rehabEvals.map((ev) => (
                <div key={ev.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-slate-900 text-sm">{ev.stream}</span>
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px] border border-amber-200">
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
                    <span className="font-bold text-teal-800 block mb-0.5">Rehabilitation Plan & Recommendations:</span>
                    <p className="text-slate-600 font-medium">{ev.notes}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Doctor Consultation Notes Timeline */}
      {activeTab === "notes" && (
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <FileText className="w-5 h-5 text-teal-600" />
                <span>Doctor Consultation & EMR Clinical Notes History</span>
              </h2>
              <p className="text-xs text-slate-500">
                Chronological SOAP clinical notes entered during doctor consultations for {selectedPatient.name}
              </p>
            </div>
            <button
              onClick={() => setShowNoteModal(true)}
              className="px-3.5 py-2 rounded-xl bg-teal-600 text-white font-bold text-xs flex items-center space-x-1.5 hover:bg-teal-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Consultation Note</span>
            </button>
          </div>

          <div className="space-y-4">
            {notesList.map((note, idx) => (
              <div
                key={note.id || idx}
                className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3 text-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold shrink-0">
                      <Stethoscope className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-extrabold text-slate-900 text-sm block">
                        {note.consultationType}
                      </span>
                      <span className="text-[11px] text-teal-700 font-bold">
                        Attending Clinician: {note.doctorName}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 font-mono text-[11px]">
                    <span className="flex items-center space-x-1 bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-600">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{note.date}</span>
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-3.5 rounded-xl border border-slate-200/80">
                    <span className="font-bold text-slate-800 block mb-1">
                      Subjective Caregiver Observations (S):
                    </span>
                    <p className="text-slate-600 leading-relaxed text-[11px]">
                      {note.subjectiveObs}
                    </p>
                  </div>

                  <div className="bg-white p-3.5 rounded-xl border border-slate-200/80">
                    <span className="font-bold text-slate-800 block mb-1">
                      Objective Clinical Exam & Findings (O):
                    </span>
                    <p className="text-slate-600 leading-relaxed text-[11px]">
                      {note.objectiveFindings}
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-teal-50/50 border border-teal-200/70 space-y-1">
                  <span className="font-bold text-teal-900 block">
                    Assessment & Treatment Plan (A/P):
                  </span>
                  <p className="text-teal-950 font-medium leading-relaxed">
                    {note.plan}
                  </p>
                  <div className="pt-2 flex items-center space-x-3 text-[10px] font-mono">
                    <span className="text-purple-800 font-bold">DSM-5: {note.dsm5Code}</span>
                    <span className="text-sky-800 font-bold">ICD-11: {note.icd11Code}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Speech & Language Profile */}
      {activeTab === "speech" && (
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
            <HeartPulse className="w-5 h-5 text-sky-600" />
            <span>Speech & Language Pathology Assessment</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-semibold block mb-1">Receptive Language Age</span>
              <span className="text-lg font-extrabold text-sky-700">2 Years 4 Months</span>
              <p className="text-[11px] text-slate-600 mt-1">Understands 1-step commands with gestural prompts.</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="text-slate-500 font-semibold block mb-1">Expressive Language Age</span>
              <span className="text-lg font-extrabold text-sky-700">1 Year 8 Months</span>
              <p className="text-[11px] text-slate-600 mt-1">Uses vocalizations & PECS Phase I picture cards.</p>
            </div>
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
              <span className="text-emerald-800 font-bold block mb-1">Augmentative Communication (AAC)</span>
              <span className="text-lg font-extrabold text-emerald-700">PECS Phase II</span>
              <p className="text-[11px] text-emerald-800 mt-1">Initiates requests using single picture symbols.</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: OT & Sensory Profile */}
      {activeTab === "ot" && (
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
            <Activity className="w-5 h-5 text-indigo-600" />
            <span>Occupational Therapy & Sensory Profile (SP-2)</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-indigo-700 block mb-1">Tactile Sensory Processing</span>
              <p className="text-slate-700 leading-relaxed">
                Hyper-responsive to wet/sticky textures (glue, finger paint). Seeks deep pressure input (hug therapy, weighted vest).
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-indigo-700 block mb-1">Auditory Sensitivity</span>
              <p className="text-slate-700 leading-relaxed">
                Covers ears in noisy environments (hand dryers, blenders). Responds well to noise-canceling headphones.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Neuropsychological Assessment */}
      {activeTab === "neuropsych" && (
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
            <Brain className="w-5 h-5 text-teal-600" />
            <span>Neuropsychological Evaluation Profile</span>
            <span className="text-[10px] bg-teal-50 text-teal-800 font-bold px-2.5 py-0.5 rounded border border-teal-200">
              Expanded Specialist Protocol
            </span>
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Evaluates executive functioning, cognitive flexibility, working memory, and joint attention processing patterns in children with ASD.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-teal-700 block mb-1">Joint Attention Index</span>
              <span className="text-xl font-extrabold text-slate-900">Low Initiating / Moderate Responding</span>
              <p className="text-[11px] text-slate-500 mt-1">Responds to examiner point in 3/5 trials; does not spontaneously point to share interest.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-bold text-teal-700 block mb-1">Cognitive Flexibility</span>
              <span className="text-xl font-extrabold text-slate-900">Rigid Routine Dependency</span>
              <p className="text-[11px] text-slate-500 mt-1">Distress when toy sorting order is changed without visual warning.</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Neurological Evaluation */}
      {activeTab === "neurology" && (
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-3">
            <Stethoscope className="w-5 h-5 text-purple-600" />
            <span>Pediatric Neurological Assessment</span>
          </h2>
          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center">
              <div>
                <span className="font-bold text-slate-800">EEG (Electroencephalogram)</span>
                <p className="text-[11px] text-slate-500">Awake & Sleep EEG recorded</p>
              </div>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">Normal (No Epileptiform Activity)</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center">
              <div>
                <span className="font-bold text-slate-800">Cranial Nerve & Reflex Exam</span>
                <p className="text-[11px] text-slate-500">Normal tone, symmetric reflexes</p>
              </div>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">Intact</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 7: DSM-5 & ICD-11 Codification Engine */}
      {activeTab === "icd11" && (
        <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Tag className="w-5 h-5 text-amber-600" />
              <span>Standardized Diagnostic Codification Engine</span>
            </h2>
            <p className="text-xs text-slate-500">Supports dual DSM-5 & WHO ICD-11 coding standards</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* DSM-5 */}
            <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">DSM-5 Diagnostic Standard</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">APA Approved</span>
              </div>
              <div className="text-lg font-extrabold text-slate-900">{selectedPatient.dsm5Code}</div>
              <div className="text-xs text-slate-700 space-y-1">
                <p>• <strong>Social Communication:</strong> Level 2 (Substantial support required)</p>
                <p>• <strong>Restricted/Repetitive Behaviors:</strong> Level 2 (Hand flapping & insistence on sameness)</p>
              </div>
            </div>

            {/* ICD-11 */}
            <div className="p-5 rounded-2xl bg-teal-50/60 border border-teal-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-teal-800 uppercase tracking-wider">WHO ICD-11 Standard</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-teal-100 text-teal-800 font-bold">Global Health Code</span>
              </div>
              <div className="text-lg font-extrabold text-slate-900">{selectedPatient.icd11Code}</div>
              <div className="text-xs text-slate-700 space-y-1">
                <p>• <strong>Category:</strong> 6A02 Autism Spectrum Disorder</p>
                <p>• <strong>Subtype:</strong> 6A02.0 (Without Disorder of Intellectual Development, with Impaired Functional Language)</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: New Doctor Consultation EMR Note Entry */}
      {showNoteModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-xl w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Stethoscope className="w-5 h-5 text-teal-600" />
                <span>Doctor Consultation EMR Entry ({selectedPatient.name})</span>
              </h3>
              <button
                onClick={() => setShowNoteModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {successAlert && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 animate-pulse">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{successAlert}</span>
              </div>
            )}

            <form onSubmit={handleSubmitClinicalNote} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Consultation Type</label>
                  <select
                    value={consultationType}
                    onChange={(e) =>
                      setConsultationType(
                        e.target.value as ClinicalNote["consultationType"]
                      )
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-bold focus:outline-none focus:border-teal-500"
                  >
                    <option value="Progress Follow-Up">Progress Follow-Up</option>
                    <option value="Baseline Assessment">Baseline Assessment</option>
                    <option value="Medication Review">Medication Review</option>
                    <option value="Therapy Adjustment">Therapy Adjustment</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Attending Clinician</label>
                  <input
                    type="text"
                    value={currentPersona.name}
                    disabled
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl p-2.5 text-slate-700 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Subjective Caregiver Report (S)</label>
                <textarea
                  placeholder="Record parent notes regarding bedtime routines, sensory triggers, social interaction..."
                  value={subjectiveObs}
                  onChange={(e) => setSubjectiveObs(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  rows={2}
                  required
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Objective Clinical Findings (O)</label>
                <textarea
                  placeholder="Record clinician observations (eye contact, joint attention, speech age, OT sensory bin response)..."
                  value={objectiveFindings}
                  onChange={(e) => setObjectiveFindings(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  rows={2}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">DSM-5 Diagnostic Code</label>
                  <input
                    type="text"
                    value={dsm5Code}
                    onChange={(e) => setDsm5Code(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">WHO ICD-11 Code</label>
                  <input
                    type="text"
                    value={icd11Code}
                    onChange={(e) => setIcd11Code(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Assessment & Clinical Plan (A/P)</label>
                <textarea
                  placeholder="Record treatment plan, therapy adjustments, medication orders, or follow-up schedules..."
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  rows={3}
                  required
                />
              </div>

              {/* Package & Therapy Advice Generator Box */}
              <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includePackageAdvice}
                    onChange={(e) => setIncludePackageAdvice(e.target.checked)}
                    className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                  />
                  <span className="font-bold text-teal-900 text-xs">
                    Recommend Care Package & Therapy Breakdown Advice for Parent
                  </span>
                </label>

                {includePackageAdvice && (
                  <div className="space-y-2 pt-2 border-t border-teal-200/80">
                    <div>
                      <label className="text-teal-900 font-bold block mb-0.5">Recommended Package Name</label>
                      <input
                        type="text"
                        value={advPackageName}
                        onChange={(e) => setAdvPackageName(e.target.value)}
                        className="w-full bg-white border border-teal-200 rounded-lg p-2 text-slate-900 font-medium"
                      />
                    </div>
                    <div>
                      <label className="text-teal-900 font-bold block mb-0.5">Advice Notes for Caregiver</label>
                      <input
                        type="text"
                        value={advPackageNotes}
                        onChange={(e) => setAdvPackageNotes(e.target.value)}
                        className="w-full bg-white border border-teal-200 rounded-lg p-2 text-slate-900 font-medium"
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Save Consultation EMR Note & Transmit Advice</span>
              </button>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}
