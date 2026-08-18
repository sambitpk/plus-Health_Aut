"use client";

import React, { createContext, useContext, useState } from "react";

export type RoleType = "doctor" | "therapist" | "aba" | "parent" | "school" | "admin";

export interface Persona {
  id: RoleType;
  name: string;
  roleTitle: string;
  avatar: string;
  badgeColor: string;
  description: string;
}

export const PERSONAS: Record<RoleType, Persona> = {
  doctor: {
    id: "doctor",
    name: "Dr. Priya Nair",
    roleTitle: "Developmental Pediatrician & Lead Clinician",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80",
    badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/40",
    description: "Full clinical access: EMR, DSM-5 / ICD-11 diagnostic coding, neuro evaluations & prescriptions.",
  },
  therapist: {
    id: "therapist",
    name: "Rahul Verma",
    roleTitle: "Speech & Occupational Pathologist",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
    description: "Therapy management access: SMART goal tracking, OT sensory profiles, and home exercise updates.",
  },
  aba: {
    id: "aba",
    name: "Ankit Mehta",
    roleTitle: "Senior ABA Specialist & BCBA",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40",
    description: "Digital ABA access: Trial-by-trial logger, ABC behavior logging, and live skill mastery graphs.",
  },
  parent: {
    id: "parent",
    name: "Meera Sharma",
    roleTitle: "Parent / Caregiver (Aarav's Mother)",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    description: "Parent portal access: Home exercise demo videos, homework checklists, and package balance.",
  },
  school: {
    id: "school",
    name: "Sunita Rao",
    roleTitle: "Special Educator (DPS Primary School)",
    avatar: "https://images.unsplash.com/photo-1580894732468-058401433556?w=150&auto=format&fit=crop&q=80",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    description: "School IEP access: Classroom feedback, behavior observations, and collaborative IEP goals.",
  },
  admin: {
    id: "admin",
    name: "Vikramaditya Roy",
    roleTitle: "Centre Operations & Revenue Director",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/40",
    description: "Enterprise operational access: Package utilization ledgers, billing, UHID registry & analytics.",
  },
};

export interface ABATrialDataPoint {
  date: string;
  trialCount: number;
  successRate: number; // percentage
  targetSkill: string;
}

export interface SMARTGoal {
  id: string;
  discipline: "Speech" | "Occupational Therapy" | "ABA Therapy" | "Behavioral";
  title: string;
  targetDate: string;
  progress: number; // 0 - 100
  status: "In Progress" | "Achieved" | "Needs Revision";
}

export interface MedicationRx {
  id: string;
  drugName: string;
  dosage: string;
  frequency: string;
  prescribedBy: string;
  notes: string;
  date: string;
  status: "Pending" | "Dispensed";
}

export interface WalletTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: "credit" | "debit";
}

export interface TherapistRecord {
  id: string;
  name: string;
  roleTitle: string;
  discipline: "Speech" | "Occupational Therapy" | "ABA Specialist" | "Neuropsychology";
  rciNumber: string;
  experience: string;
  activePatientsCount: number;
  status: "Active Credentialed" | "Onboarding Review";
}

export interface ScreeningRecord {
  id: string;
  toolName: string;
  score: string;
  riskLevel: "Low Risk" | "Moderate Risk" | "High Risk";
  date: string;
  clinician: string;
}

export interface DisciplineVisitBreakdown {
  discipline: "Speech" | "Occupational Therapy" | "ABA Therapy" | "School Visit";
  totalVisits: number;
  usedVisits: number;
  assignedTherapist: string;
}

export interface ConsultationRequest {
  status: "Parent Follow-Up Requested" | "New Screening Flag" | "Routine Progress Review";
  requestedBy: string;
  date: string;
  reason: string;
}

export interface ClinicalNote {
  id: string;
  date: string;
  doctorName: string;
  consultationType: "Baseline Assessment" | "Progress Follow-Up" | "Medication Review" | "Therapy Adjustment";
  subjectiveObs: string;
  objectiveFindings: string;
  dsm5Code: string;
  icd11Code: string;
  plan: string;
}

export interface PharmacyInventoryItem {
  id: string;
  name: string;
  category: "Neuro-Medication" | "Supplement" | "Sensory Tool" | "OTC Care";
  batchNo: string;
  unitPrice: number;
  stockQty: number;
  hsnCode: string;
}

export interface PharmacyInvoiceLineItem {
  name: string;
  batchNo: string;
  hsnCode: string;
  qty: number;
  unitPrice: number;
  lineTotal: number;
}

export interface PharmacyInvoice {
  id: string;
  invoiceNo: string;
  date: string;
  time: string;
  patientId: string;
  patientName: string;
  uhid: string;
  abhaId: string;
  doctorName: string;
  items: PharmacyInvoiceLineItem[];
  subtotal: number;
  cgst: number;
  sgst: number;
  grandTotal: number;
  paymentMode: "Caregiver Digital Wallet" | "Cash / UPI";
}


export interface RehabCentreTenant {
  id: string;
  name: string;
  logo?: string;
  type: "dedicated_autism" | "multi_discipline_rehab";
  typeLabel: string;
  subscriptionTier: "Growth SaaS" | "Enterprise Hospital";
  city: string;
  mrr: number; // Monthly Recurring Revenue in ₹
  patientCount: number;
  therapistCount: number;
  enabledModules: string[];
}

export interface RehabEvaluationRecord {
  id: string;
  date: string;
  stream: "Cerebral Palsy Physiotherapy" | "ADHD Behavioral Scale" | "Speech & Audiology" | "Sensory OT";
  evaluator: string;
  findings: string;
  scoreOrLevel: string;
  notes: string;
}

export interface Patient {
  id: string;
  centreId?: string;
  name: string;
  age: string;
  gender: string;
  uhid: string;
  abhaId: string;
  photo: string;
  diagnosis: string;
  dsm5Code: string;
  icd11Code: string;
  screening: ScreeningRecord[];
  goals: SMARTGoal[];
  medications: MedicationRx[];
  abaTrials: ABATrialDataPoint[];
  walletBalance: number; // in INR ₹
  walletTransactions: WalletTransaction[];
  consultationRequest?: ConsultationRequest;
  clinicalNotes?: ClinicalNote[];
  rehabEvaluations?: RehabEvaluationRecord[];
  recommendedPackage?: {
    packageName: string;
    breakdown: DisciplineVisitBreakdown[];
    totalPrice: number;
    notes: string;
    date: string;
  };
  packageInfo: {
    packageName: string;
    totalSessions: number;
    usedSessions: number;
    expiryDate: string;
    breakdown?: DisciplineVisitBreakdown[];
  };
  schoolFeedback: Array<{ date: string; teacher: string; note: string }>;
  homeExercises: Array<{ id: string; title: string; videoUrl: string; completed: boolean }>;
}




const INITIAL_THERAPISTS: TherapistRecord[] = [
  {
    id: "th-1",
    name: "Rahul Verma",
    roleTitle: "Lead Speech Language Pathologist",
    discipline: "Speech",
    rciNumber: "RCI-SLP-2021-9401",
    experience: "7 Years Pediatric Experience",
    activePatientsCount: 18,
    status: "Active Credentialed",
  },
  {
    id: "th-2",
    name: "Sunita Deshmukh",
    roleTitle: "Occupational & Sensory Integration Specialist",
    discipline: "Occupational Therapy",
    rciNumber: "RCI-OT-2019-5821",
    experience: "9 Years Pediatric Experience",
    activePatientsCount: 14,
    status: "Active Credentialed",
  },
  {
    id: "th-3",
    name: "Ankit Mehta",
    roleTitle: "Senior BCBA / ABA Specialist",
    discipline: "ABA Specialist",
    rciNumber: "BCBA-INT-2022-1049",
    experience: "5 Years Early Intervention",
    activePatientsCount: 12,
    status: "Active Credentialed",
  },
];

const INITIAL_PATIENTS: Patient[] = [
  {
    id: "aarav",
    centreId: "plus-delhi-autism",
    name: "Aarav Sharma",
    age: "4 Years 2 Months",
    gender: "Male",
    uhid: "PLUS-DEL-0841",
    abhaId: "91-4820-1940-5821",
    photo: "https://images.unsplash.com/photo-1543332164-6e82f355badc?w=150&auto=format&fit=crop&q=80",
    diagnosis: "Autism Spectrum Disorder (Level 2 - Requires Substantial Support)",
    dsm5Code: "299.00 (ASD Level 2 with Speech Impairment)",
    icd11Code: "6A02.0 (Autism Spectrum Disorder without ID, with Impaired Language)",
    walletBalance: 35000,
    walletTransactions: [
      { id: "tx-1", date: "2026-07-01", description: "Caregiver Wallet Deposit", amount: 50000, type: "credit" },
      { id: "tx-2", date: "2026-07-15", description: "Package Deduct: Comprehensive Pack (36 Sessions)", amount: 15000, type: "debit" },
    ],
    consultationRequest: {
      status: "Parent Follow-Up Requested",
      requestedBy: "Meera Sharma (Mother)",
      date: "2026-08-16",
      reason: "Parent requested pediatric neurologist follow-up for bedtime sensory restlessness & Melatonin dosage review.",
    },
    screening: [
      {
        id: "scr-1",
        toolName: "M-CHAT-R/F",
        score: "8 / 20",
        riskLevel: "High Risk",
        date: "2026-07-15",
        clinician: "Dr. Priya Nair",
      },
      {
        id: "scr-2",
        toolName: "CARS-2 (Childhood Autism Rating Scale)",
        score: "36.5",
        riskLevel: "High Risk",
        date: "2026-07-18",
        clinician: "Dr. Priya Nair",
      },
    ],
    goals: [
      {
        id: "g1",
        discipline: "Speech",
        title: "Sustain eye contact & initiate 2-word requests (e.g. 'Want water') in 4/5 attempts",
        targetDate: "2026-09-30",
        progress: 65,
        status: "In Progress",
      },
      {
        id: "g2",
        discipline: "Occupational Therapy",
        title: "Tolerate tactile sensory stimuli (kinetic sand & rice bin) for 10 consecutive mins",
        targetDate: "2026-10-15",
        progress: 80,
        status: "In Progress",
      },
      {
        id: "g3",
        discipline: "ABA Therapy",
        title: "Master 15 Receptive Identification targets (animals & daily objects) independently",
        targetDate: "2026-09-15",
        progress: 90,
        status: "In Progress",
      },
    ],
    medications: [
      {
        id: "m1",
        drugName: "Melatonin Oral Drops",
        dosage: "1.5 mg",
        frequency: "Once daily (30 mins before sleep)",
        prescribedBy: "Dr. Priya Nair",
        notes: "For bedtime sensory restlessness & delayed sleep latency.",
        date: "2026-08-01",
        status: "Pending",
      },
      {
        id: "m2",
        drugName: "Multivitamin & Omega-3 Pediatric Syrup",
        dosage: "5 ml",
        frequency: "Once daily after breakfast",
        prescribedBy: "Dr. Priya Nair",
        notes: "Nutritional neurodevelopmental support.",
        date: "2026-07-20",
        status: "Dispensed",
      },
    ],
    abaTrials: [
      { date: "Aug 01", trialCount: 20, successRate: 45, targetSkill: "Eye Contact Initiation" },
      { date: "Aug 04", trialCount: 25, successRate: 55, targetSkill: "Receptive Object ID" },
      { date: "Aug 07", trialCount: 30, successRate: 68, targetSkill: "Receptive Object ID" },
      { date: "Aug 10", trialCount: 30, successRate: 75, targetSkill: "Verbal Imitation" },
      { date: "Aug 13", trialCount: 35, successRate: 85, targetSkill: "Expressive Requesting" },
      { date: "Aug 15", trialCount: 40, successRate: 88, targetSkill: "Expressive Requesting" },
    ],
    packageInfo: {
      packageName: "Longitudinal Multidisciplinary Care & Intervention Plan (36 Sessions)",
      totalSessions: 36,
      usedSessions: 22,
      expiryDate: "2026-11-30",
      breakdown: [
        { discipline: "Speech", totalVisits: 12, usedVisits: 8, assignedTherapist: "Rahul Verma (SLP)" },
        { discipline: "Occupational Therapy", totalVisits: 12, usedVisits: 9, assignedTherapist: "Sunita Deshmukh (OT)" },
        { discipline: "ABA Therapy", totalVisits: 10, usedVisits: 5, assignedTherapist: "Ankit Mehta (BCBA)" },
        { discipline: "School Visit", totalVisits: 2, usedVisits: 0, assignedTherapist: "Sunita Rao (Special Educator)" },
      ],
    },
    schoolFeedback: [
      {
        date: "2026-08-10",
        teacher: "Sunita Rao (Special Educator)",
        note: "Aarav responded well to the visual cue schedule today during circle time. Reduced vocal tantrum duration when transitioning to art class.",
      },
    ],
    homeExercises: [
      { id: "he1", title: "Joint Attention Bubbles Exercise (10 mins/day)", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", completed: true },
      { id: "he2", title: "Sensory Rice Bin Tactile Desensitization", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", completed: false },
      { id: "he3", title: "Visual PECS Flashcard Matching at Mealtime", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", completed: true },
    ],
  },
  {
    id: "ananya",
    centreId: "plus-delhi-autism",
    name: "Ananya Verma",
    age: "3 Years 1 Month",
    gender: "Female",
    uhid: "PLUS-DEL-0912",
    abhaId: "91-3310-8819-2041",
    photo: "https://images.unsplash.com/photo-1595454038955-425233635c54?w=150&auto=format&fit=crop&q=80",
    diagnosis: "Early Intervention Phase - Social Communication Delay",
    dsm5Code: "299.00 (ASD Level 1)",
    icd11Code: "6A02.0 (Autism Spectrum Disorder)",
    walletBalance: 20000,
    walletTransactions: [
      { id: "tx-3", date: "2026-08-01", description: "Caregiver Wallet Deposit", amount: 20000, type: "credit" },
    ],
    consultationRequest: {
      status: "New Screening Flag",
      requestedBy: "Dr. Priya Nair (M-CHAT Screening)",
      date: "2026-08-15",
      reason: "Screening Flagged: M-CHAT score 4/20 Moderate Risk requiring pediatric baseline & neuro eval.",
    },
    screening: [
      {
        id: "scr-3",
        toolName: "M-CHAT-R/F",
        score: "4 / 20",
        riskLevel: "Moderate Risk",
        date: "2026-08-01",
        clinician: "Dr. Priya Nair",
      },
    ],
    goals: [
      {
        id: "g4",
        discipline: "Speech",
        title: "Imitate 5 environmental sounds (e.g. animal noises, horn) during play",
        targetDate: "2026-10-01",
        progress: 50,
        status: "In Progress",
      },
    ],
    medications: [],
    abaTrials: [
      { date: "Aug 05", trialCount: 15, successRate: 50, targetSkill: "Sound Imitation" },
      { date: "Aug 12", trialCount: 20, successRate: 70, targetSkill: "Sound Imitation" },
    ],
    packageInfo: {
      packageName: "Early Intervention Starter Pack (12 Sessions)",
      totalSessions: 12,
      usedSessions: 4,
      expiryDate: "2026-10-31",
      breakdown: [
        { discipline: "Speech", totalVisits: 6, usedVisits: 2, assignedTherapist: "Rahul Verma (SLP)" },
        { discipline: "Occupational Therapy", totalVisits: 6, usedVisits: 2, assignedTherapist: "Sunita Deshmukh (OT)" },
      ],
    },
    schoolFeedback: [],
    homeExercises: [
      { id: "he4", title: "Mirror Sound Copying Routine", videoUrl: "", completed: true },
    ],
  },

  // 🏥 MUMBAI APEX MULTI-DISCIPLINE REHAB PATIENTS
  {
    id: "kabir",
    centreId: "apex-mumbai-rehab",
    name: "Master Kabir Shah",
    age: "5 Years 4 Months",
    gender: "Male",
    uhid: "APEX-MUM-1102",
    abhaId: "91-5501-9982-1011",
    photo: "https://images.unsplash.com/photo-1543332164-6e82f355badc?w=150&auto=format&fit=crop&q=80",
    diagnosis: "Cerebral Palsy (Spastic Diplegia GMFCS Level II) & ASD",
    dsm5Code: "299.00 (ASD Level 2)",
    icd11Code: "8D20 (Cerebral Palsy)",
    walletBalance: 45000,
    walletTransactions: [
      { id: "tx-m1", date: "2026-08-01", description: "Caregiver Wallet Deposit (Apex Mumbai)", amount: 60000, type: "credit" },
      { id: "tx-m2", date: "2026-08-05", description: "Gait & AFO Fitting Session", amount: 15000, type: "debit" },
    ],
    rehabEvaluations: [
      {
        id: "eval-m1",
        date: "2026-08-10",
        stream: "Cerebral Palsy Physiotherapy",
        evaluator: "Dr. Ananya Sharma (PT)",
        findings: "Spasticity in bilateral gastrocnemius muscles. GMFCS Level II rating.",
        scoreOrLevel: "GMFCS Level II",
        notes: "Prescribed 4x/week active gait therapy and night splinting.",
      },
    ],
    screening: [],
    goals: [
      {
        id: "gm1",
        discipline: "Occupational Therapy",
        title: "Achieve independent 10-meter gait without scissoring",
        targetDate: "2026-10-30",
        progress: 70,
        status: "In Progress",
      },
    ],
    medications: [],
    abaTrials: [],
    packageInfo: {
      packageName: "Apex Multi-Discipline Neuro Rehabilitation Pack (24 Sessions)",
      totalSessions: 24,
      usedSessions: 8,
      expiryDate: "2026-12-31",
    },
    schoolFeedback: [],
    homeExercises: [],
  },
  {
    id: "riya",
    centreId: "apex-mumbai-rehab",
    name: "Baby Riya Kulkarni",
    age: "3 Years 6 Months",
    gender: "Female",
    uhid: "APEX-MUM-1103",
    abhaId: "91-3320-8812-7009",
    photo: "https://images.unsplash.com/photo-1595454038955-425233635c54?w=150&auto=format&fit=crop&q=80",
    diagnosis: "ADHD (Hyperactive-Impulsive Type) & Pediatric Speech Delay",
    dsm5Code: "314.01 (ADHD Combined)",
    icd11Code: "6A05.0 (ADHD)",
    walletBalance: 28000,
    walletTransactions: [
      { id: "tx-m3", date: "2026-08-02", description: "Caregiver Wallet Deposit", amount: 28000, type: "credit" },
    ],
    rehabEvaluations: [
      {
        id: "eval-m2",
        date: "2026-08-02",
        stream: "ADHD Behavioral Scale",
        evaluator: "Dr. Priya Nair",
        findings: "Vanderbilt ADHD Rating Scale score 16/24.",
        scoreOrLevel: "Vanderbilt 16/24",
        notes: "Recommended sensory break timers every 15 mins during structured play.",
      },
    ],
    screening: [],
    goals: [],
    medications: [],
    abaTrials: [],
    packageInfo: {
      packageName: "ADHD & Behavioral Early Intervention Pack (12 Sessions)",
      totalSessions: 12,
      usedSessions: 3,
      expiryDate: "2026-11-15",
    },
    schoolFeedback: [],
    homeExercises: [],
  },

  // 🏥 BENGALURU RAINBOW CLINIC PATIENTS
  {
    id: "vivaan",
    centreId: "rainbow-bengaluru-rehab",
    name: "Master Vivaan Reddy",
    age: "4 Years 8 Months",
    gender: "Male",
    uhid: "RNB-BLR-2201",
    abhaId: "91-7711-4455-9900",
    photo: "https://images.unsplash.com/photo-1543332164-6e82f355badc?w=150&auto=format&fit=crop&q=80",
    diagnosis: "Pediatric Speech & Audiology Impairment (15 dB HL)",
    dsm5Code: "315.39 (Phonological Disorder)",
    icd11Code: "6A01.0 (Developmental Speech Sound Disorder)",
    walletBalance: 32000,
    walletTransactions: [
      { id: "tx-b1", date: "2026-08-01", description: "Caregiver Wallet Deposit (Rainbow Bengaluru)", amount: 32000, type: "credit" },
    ],
    rehabEvaluations: [
      {
        id: "eval-b1",
        date: "2026-07-20",
        stream: "Speech & Audiology",
        evaluator: "Rahul Verma (SLP)",
        findings: "Pure Tone Audiometry within normal limits (15 dB HL bilaterally). Phonological speech clarity at 65%.",
        scoreOrLevel: "Audiometry: 15 dB (Normal)",
        notes: "Targeting bilabial consonant production /p/, /b/, /m/.",
      },
    ],
    screening: [],
    goals: [],
    medications: [],
    abaTrials: [],
    packageInfo: {
      packageName: "Speech & Audiology Comprehensive Pack (16 Sessions)",
      totalSessions: 16,
      usedSessions: 6,
      expiryDate: "2026-11-30",
    },
    schoolFeedback: [],
    homeExercises: [],
  },

];

export interface UserCredentialRecord {
  role: RoleType;
  centreId: string;
  password: string;
  redirectUrl: string;
  persona: Persona;
}

export const USER_CREDENTIALS: Record<string, UserCredentialRecord> = {
  // 🧩 Delhi Dedicated Autism Centre
  "doctor.delhi@plusplus.com": {
    role: "doctor",
    centreId: "plus-delhi-autism",
    password: "doc123",
    redirectUrl: "/dashboard",
    persona: {
      id: "doctor",
      name: "Dr. Priya Nair",
      roleTitle: "Pediatric Neurologist & Lead Autism Clinician (Delhi)",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80",
      badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/40",
      description: "Full clinical access for Delhi Autism Centre: EMR, DSM-5 / ICD-11, neuro evaluations & prescriptions.",
    },
  },
  "parent.delhi@plusplus.com": {
    role: "parent",
    centreId: "plus-delhi-autism",
    password: "parent123",
    redirectUrl: "/dashboard/parent-portal",
    persona: {
      id: "parent",
      name: "Meera Sharma",
      roleTitle: "Caregiver (Mother of Aarav Sharma, Delhi)",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
      description: "Parent portal access for Aarav Sharma at Delhi Autism Centre.",
    },
  },
  "therapist.delhi@plusplus.com": {
    role: "therapist",
    centreId: "plus-delhi-autism",
    password: "therapist123",
    redirectUrl: "/dashboard/therapy-planning",
    persona: {
      id: "therapist",
      name: "Ankit Mehta",
      roleTitle: "Senior BCBA / Lead ABA Specialist (Delhi)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40",
      description: "Digital ABA & Therapy management at Delhi Autism Centre.",
    },
  },

  // 🏥 Mumbai Apex Multi-Discipline Rehab Hospital
  "doctor.mumbai@plusplus.com": {
    role: "doctor",
    centreId: "apex-mumbai-rehab",
    password: "doc123",
    redirectUrl: "/dashboard",
    persona: {
      id: "doctor",
      name: "Dr. Rajesh Kulkarni",
      roleTitle: "Chief Pediatric Physiatrist & Neuro-Rehab Director (Mumbai)",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80",
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/40",
      description: "Full clinical access for Apex Mumbai: Cerebral palsy GMFCS, ADHD Vanderbilt scale, and Physio EMR.",
    },
  },
  "parent.mumbai@plusplus.com": {
    role: "parent",
    centreId: "apex-mumbai-rehab",
    password: "parent123",
    redirectUrl: "/dashboard/parent-portal",
    persona: {
      id: "parent",
      name: "Vikram Shah",
      roleTitle: "Caregiver (Father of Master Kabir Shah, Mumbai)",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
      description: "Parent portal access for Master Kabir Shah at Apex Mumbai Rehab Hospital.",
    },
  },
  "therapist.mumbai@plusplus.com": {
    role: "therapist",
    centreId: "apex-mumbai-rehab",
    password: "therapist123",
    redirectUrl: "/dashboard/therapy-planning",
    persona: {
      id: "therapist",
      name: "Dr. Ananya Sharma (PT)",
      roleTitle: "Lead Cerebral Palsy & Gait Physiotherapist (Mumbai)",
      avatar: "https://images.unsplash.com/photo-1594824813566-88855ce78947?w=150&auto=format&fit=crop&q=80",
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/40",
      description: "Physiotherapy & Gait analysis logger at Apex Mumbai Rehab Hospital.",
    },
  },

  // 🏥 Bengaluru Rainbow Multi-Discipline Clinic
  "doctor.bengaluru@plusplus.com": {
    role: "doctor",
    centreId: "rainbow-bengaluru-rehab",
    password: "doc123",
    redirectUrl: "/dashboard",
    persona: {
      id: "doctor",
      name: "Dr. Srinivas Rao",
      roleTitle: "Director of Audiology & Developmental Pediatrics (Bengaluru)",
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&auto=format&fit=crop&q=80",
      badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/40",
      description: "Full clinical access for Rainbow Bengaluru: Speech & Audiology pure-tone tests and developmental EMR.",
    },
  },
  "parent.bengaluru@plusplus.com": {
    role: "parent",
    centreId: "rainbow-bengaluru-rehab",
    password: "parent123",
    redirectUrl: "/dashboard/parent-portal",
    persona: {
      id: "parent",
      name: "Kavita Reddy",
      roleTitle: "Caregiver (Mother of Master Vivaan Reddy, Bengaluru)",
      avatar: "https://images.unsplash.com/photo-1580894732468-058401433556?w=150&auto=format&fit=crop&q=80",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
      description: "Parent portal access for Master Vivaan Reddy at Rainbow Bengaluru Clinic.",
    },
  },
  "therapist.bengaluru@plusplus.com": {
    role: "therapist",
    centreId: "rainbow-bengaluru-rehab",
    password: "therapist123",
    redirectUrl: "/dashboard/therapy-planning",
    persona: {
      id: "therapist",
      name: "Rahul Verma (SLP)",
      roleTitle: "Chief Speech Language Pathologist & Audiologist (Bengaluru)",
      avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&auto=format&fit=crop&q=80",
      badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/40",
      description: "Speech & Audiology session logger at Rainbow Bengaluru Clinic.",
    },
  },

  // Default Legacy Fallbacks
  "doctor@plusplus.com": {
    role: "doctor",
    centreId: "plus-delhi-autism",
    password: "doc123",
    redirectUrl: "/dashboard",
    persona: PERSONAS.doctor,
  },
  "parent@plusplus.com": {
    role: "parent",
    centreId: "plus-delhi-autism",
    password: "parent123",
    redirectUrl: "/dashboard/parent-portal",
    persona: PERSONAS.parent,
  },
  "therapist@plusplus.com": {
    role: "therapist",
    centreId: "plus-delhi-autism",
    password: "therapist123",
    redirectUrl: "/dashboard/therapy-planning",
    persona: PERSONAS.therapist,
  },
  "aba@plusplus.com": {
    role: "aba",
    centreId: "plus-delhi-autism",
    password: "aba123",
    redirectUrl: "/dashboard/aba-logger",
    persona: PERSONAS.aba,
  },
  "school@plusplus.com": {
    role: "school",
    centreId: "plus-delhi-autism",
    password: "school123",
    redirectUrl: "/dashboard/school-iep",
    persona: PERSONAS.school,
  },
  "admin@plusplus.com": {
    role: "admin",
    centreId: "plus-delhi-autism",
    password: "admin123",
    redirectUrl: "/dashboard/saas-admin",
    persona: PERSONAS.admin,
  },
};



export interface AppContextType {
  currentPersona: Persona;
  switchPersona: (role: RoleType) => void;
  patients: Patient[];
  selectedPatientId: string;
  selectedPatient: Patient;
  selectPatient: (id: string) => void;
  therapists: TherapistRecord[];
  isAuthenticated: boolean;
  login: (role: RoleType) => void;
  loginWithCredentials: (email: string, password: string) => { success: boolean; role?: RoleType; redirectUrl?: string; error?: string };
  logout: () => void;
  logABATrial: (patientId: string, skill: string, isSuccess: boolean) => void;
  updateGoalProgress: (patientId: string, goalId: string, progress: number) => void;
  recordDeduction: (patientId: string) => void;
  addSchoolFeedback: (patientId: string, text: string) => void;
  toggleHomeExercise: (patientId: string, exerciseId: string) => void;
  topUpWallet: (patientId: string, amount: number) => void;
  orderCarePackage: (patientId: string, packageName: string, totalSessions: number, price: number) => void;
  dispensePrescription: (patientId: string, rxId: string, paymentMethod?: "wallet" | "cash") => void;
  onboardTherapist: (name: string, roleTitle: string, discipline: TherapistRecord["discipline"], rciNumber: string, experience: string) => void;
  createCustomBundle: (patientId: string, packageName: string, breakdown: DisciplineVisitBreakdown[], totalPrice: number, expiryMonths: number) => void;
  recordDisciplineVisitDeduction: (patientId: string, discipline: DisciplineVisitBreakdown["discipline"]) => void;
  addPrescription: (patientId: string, drugName: string, dosage: string, frequency: string, notes: string) => void;
  addNewPatient: (data: { name: string; age: string; gender: string; diagnosis: string; dsm5Code?: string; icd11Code?: string; initialWallet?: number }) => Patient;
  addClinicalNote: (patientId: string, note: Omit<ClinicalNote, "id" | "date" | "doctorName">) => void;
  requestConsultation: (patientId: string, reason: string, paymentMethod: "wallet" | "online", fee?: number) => void;
  recommendPackageAdvice: (patientId: string, packageName: string, breakdown: DisciplineVisitBreakdown[], totalPrice: number, notes: string) => void;
  centres: RehabCentreTenant[];
  currentCentreId: string;
  currentCentre: RehabCentreTenant;
  switchCentre: (centreId: string) => void;
  onboardNewCentre: (data: Omit<RehabCentreTenant, "id" | "mrr" | "patientCount" | "therapistCount">) => RehabCentreTenant;
  addRehabEvaluation: (patientId: string, evalData: Omit<RehabEvaluationRecord, "id" | "date">) => void;
  pharmacyInventory: PharmacyInventoryItem[];
  pharmacyInvoices: PharmacyInvoice[];
  createPharmacyInvoice: (
    patientId: string,
    items: Array<{ name: string; batchNo: string; hsnCode: string; qty: number; unitPrice: number }>,
    paymentMethod: "wallet" | "cash"
  ) => PharmacyInvoice;
  restockPharmacyItem: (itemId: string, addQty: number) => void;
  addNewPharmacyItem: (item: Omit<PharmacyInventoryItem, "id">) => void;
}

export const INITIAL_CENTRES: RehabCentreTenant[] = [
  {
    id: "plus-delhi-autism",
    name: "PLUS+ Autism Centre of Excellence",
    type: "dedicated_autism",
    typeLabel: "Dedicated Autism Centre",
    subscriptionTier: "Enterprise Hospital",
    city: "New Delhi",
    mrr: 45000,
    patientCount: 142,
    therapistCount: 18,
    enabledModules: ["autism_emr", "aba_logger", "mchat_screening", "school_iep", "pharmacy"],
  },
  {
    id: "apex-mumbai-rehab",
    name: "Apex Integrated Neuro & Child Rehab Hospital",
    type: "multi_discipline_rehab",
    typeLabel: "Multi-Discipline Rehab",
    subscriptionTier: "Enterprise Hospital",
    city: "Mumbai",
    mrr: 85000,
    patientCount: 310,
    therapistCount: 34,
    enabledModules: ["autism_emr", "aba_logger", "physiotherapy_cp", "adhd_tracker", "speech_audiology", "pharmacy"],
  },
  {
    id: "rainbow-bengaluru-rehab",
    name: "Rainbow Developmental & Adult Rehab Clinic",
    type: "multi_discipline_rehab",
    typeLabel: "Multi-Discipline Rehab",
    subscriptionTier: "Growth SaaS",
    city: "Bengaluru",
    mrr: 65000,
    patientCount: 195,
    therapistCount: 22,
    enabledModules: ["autism_emr", "physiotherapy_cp", "speech_audiology", "sensory_ot", "pharmacy"],
  },
];

const INITIAL_PHARMACY_INVENTORY: PharmacyInventoryItem[] = [
  { id: "inv-1", name: "Melatonin Oral Drops (1.5mg/ml)", category: "Neuro-Medication", batchNo: "MLT-2026-081", unitPrice: 450, stockQty: 140, hsnCode: "3004" },
  { id: "inv-2", name: "Omega-3 Pediatric DHA Syrup (200ml)", category: "Supplement", batchNo: "OMG-2026-112", unitPrice: 650, stockQty: 85, hsnCode: "3004" },
  { id: "inv-3", name: "Sensory Calming Chewable Tablets", category: "Sensory Tool", batchNo: "SCC-2026-044", unitPrice: 380, stockQty: 12, hsnCode: "3004" },
  { id: "inv-4", name: "Pediatric Vitamin D3 Drops (400 IU)", category: "Supplement", batchNo: "VTD-2026-901", unitPrice: 280, stockQty: 90, hsnCode: "3004" },
  { id: "inv-5", name: "Magnesium Glycinate Oral Solution", category: "Neuro-Medication", batchNo: "MGG-2026-302", unitPrice: 520, stockQty: 45, hsnCode: "3004" },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<RoleType>("doctor");
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [therapists, setTherapists] = useState<TherapistRecord[]>(INITIAL_THERAPISTS);
  const [centres, setCentres] = useState<RehabCentreTenant[]>(INITIAL_CENTRES);
  const [currentCentreId, setCurrentCentreId] = useState<string>("plus-delhi-autism");
  const [selectedPatientId, setSelectedPatientId] = useState<string>("aarav");
  const [pharmacyInventory, setPharmacyInventory] = useState<PharmacyInventoryItem[]>(INITIAL_PHARMACY_INVENTORY);
  const [pharmacyInvoices, setPharmacyInvoices] = useState<PharmacyInvoice[]>([]);
  const [customPersona, setCustomPersona] = useState<Persona | null>(null);

  const currentPersona = customPersona || PERSONAS[role];
  const currentCentre = centres.find((c) => c.id === currentCentreId) || centres[0];
  const selectedPatient = patients.find((p) => p.id === selectedPatientId) || patients[0];

  const switchPersona = (newRole: RoleType) => {
    setRole(newRole);
    setCustomPersona(null);
  };

  const switchCentre = (centreId: string) => {
    setCurrentCentreId(centreId);
    const firstPt = patients.find((p) => p.centreId === centreId);
    if (firstPt) {
      setSelectedPatientId(firstPt.id);
    }
  };

  const selectPatient = (id: string) => {
    setSelectedPatientId(id);
  };



  const logABATrial = (patientId: string, skill: string, isSuccess: boolean) => {
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        const lastTrial = pt.abaTrials[pt.abaTrials.length - 1];
        const newCount = (lastTrial?.trialCount || 20) + 1;
        const currentSuccesses = Math.round(((lastTrial?.successRate || 75) / 100) * (lastTrial?.trialCount || 20));
        const newSuccesses = isSuccess ? currentSuccesses + 1 : currentSuccesses;
        const newRate = Math.round((newSuccesses / newCount) * 100);

        const today = new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" });
        const updatedTrials = [
          ...pt.abaTrials,
          { date: today, trialCount: newCount, successRate: newRate, targetSkill: skill },
        ];

        return { ...pt, abaTrials: updatedTrials };
      })
    );
  };

  const updateGoalProgress = (patientId: string, goalId: string, progress: number) => {
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        const updatedGoals = pt.goals.map((g) => {
          if (g.id !== goalId) return g;
          return {
            ...g,
            progress,
            status: progress >= 100 ? ("Achieved" as const) : ("In Progress" as const),
          };
        });
        return { ...pt, goals: updatedGoals };
      })
    );
  };

  const recordDeduction = (patientId: string) => {
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        if (pt.packageInfo.usedSessions >= pt.packageInfo.totalSessions) return pt;
        const today = new Date().toISOString().split("T")[0];
        const sessionDebitTx: WalletTransaction = {
          id: "tx-" + Date.now(),
          date: today,
          description: "Session Check-in Deduction (Therapist Audit)",
          amount: 1200,
          type: "debit",
        };
        return {
          ...pt,
          walletTransactions: [sessionDebitTx, ...pt.walletTransactions],
          packageInfo: {
            ...pt.packageInfo,
            usedSessions: pt.packageInfo.usedSessions + 1,
          },
        };
      })
    );
  };

  const addSchoolFeedback = (patientId: string, text: string) => {
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        const today = new Date().toISOString().split("T")[0];
        const newFeedback = [
          { date: today, teacher: currentPersona.name + " (" + currentPersona.roleTitle + ")", note: text },
          ...pt.schoolFeedback,
        ];
        return { ...pt, schoolFeedback: newFeedback };
      })
    );
  };

  const toggleHomeExercise = (patientId: string, exerciseId: string) => {
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        const updatedExercises = pt.homeExercises.map((e) =>
          e.id === exerciseId ? { ...e, completed: !e.completed } : e
        );
        return { ...pt, homeExercises: updatedExercises };
      })
    );
  };

  const topUpWallet = (patientId: string, amount: number) => {
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        const today = new Date().toISOString().split("T")[0];
        const newTx: WalletTransaction = {
          id: "tx-" + Date.now(),
          date: today,
          description: "Caregiver Digital Wallet Top-Up",
          amount,
          type: "credit",
        };
        return {
          ...pt,
          walletBalance: pt.walletBalance + amount,
          walletTransactions: [newTx, ...pt.walletTransactions],
        };
      })
    );
  };

  const orderCarePackage = (patientId: string, packageName: string, totalSessions: number, price: number) => {
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        const today = new Date().toISOString().split("T")[0];
        const expiry = new Date();
        expiry.setMonth(expiry.getMonth() + 6);
        const expiryStr = expiry.toISOString().split("T")[0];

        const newTx: WalletTransaction = {
          id: "tx-" + Date.now(),
          date: today,
          description: `Care Package Purchase: ${packageName}`,
          amount: price,
          type: "debit",
        };

        return {
          ...pt,
          walletBalance: Math.max(0, pt.walletBalance - price),
          walletTransactions: [newTx, ...pt.walletTransactions],
          packageInfo: {
            packageName,
            totalSessions,
            usedSessions: 0,
            expiryDate: expiryStr,
          },
        };
      })
    );
  };

  const dispensePrescription = (
    patientId: string,
    rxId: string,
    paymentMethod: "wallet" | "cash" = "cash"
  ) => {
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        const today = new Date().toISOString().split("T")[0];
        const rx = pt.medications.find((m) => m.id === rxId);
        const medCost = 450; // standard dispensary charge

        const updatedMeds = pt.medications.map((m) =>
          m.id === rxId ? { ...m, status: "Dispensed" as const } : m
        );

        let updatedWallet = pt.walletBalance;
        let updatedTxs = pt.walletTransactions;

        if (paymentMethod === "wallet") {
          updatedWallet = Math.max(0, pt.walletBalance - medCost);
          const newTx: WalletTransaction = {
            id: "tx-" + Date.now(),
            date: today,
            description: `Pharmacy E-Rx Fulfill: ${rx?.drugName || "Medication"}`,
            amount: medCost,
            type: "debit",
          };
          updatedTxs = [newTx, ...pt.walletTransactions];
        }

        return {
          ...pt,
          medications: updatedMeds,
          walletBalance: updatedWallet,
          walletTransactions: updatedTxs,
        };
      })
    );
  };


  const onboardTherapist = (
    name: string,
    roleTitle: string,
    discipline: TherapistRecord["discipline"],
    rciNumber: string,
    experience: string
  ) => {
    const newRecord: TherapistRecord = {
      id: "th-" + Date.now(),
      name,
      roleTitle,
      discipline,
      rciNumber,
      experience,
      activePatientsCount: 1,
      status: "Active Credentialed",
    };
    setTherapists((prev) => [newRecord, ...prev]);
  };

  const createCustomBundle = (
    patientId: string,
    packageName: string,
    breakdown: DisciplineVisitBreakdown[],
    totalPrice: number,
    expiryMonths: number
  ) => {
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        const totalVisits = breakdown.reduce((sum, item) => sum + item.totalVisits, 0);
        const today = new Date().toISOString().split("T")[0];
        const expiry = new Date();
        expiry.setMonth(expiry.getMonth() + expiryMonths);
        const expiryStr = expiry.toISOString().split("T")[0];

        const newTx: WalletTransaction = {
          id: "tx-" + Date.now(),
          date: today,
          description: `Custom Care Bundle Order: ${packageName}`,
          amount: totalPrice,
          type: "debit",
        };

        return {
          ...pt,
          walletBalance: Math.max(0, pt.walletBalance - totalPrice),
          walletTransactions: [newTx, ...pt.walletTransactions],
          packageInfo: {
            packageName,
            totalSessions: totalVisits,
            usedSessions: 0,
            expiryDate: expiryStr,
            breakdown,
          },
        };
      })
    );
  };

  const recordDisciplineVisitDeduction = (
    patientId: string,
    discipline: DisciplineVisitBreakdown["discipline"]
  ) => {
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId || !pt.packageInfo.breakdown) return pt;
        const today = new Date().toISOString().split("T")[0];

        const updatedBreakdown = pt.packageInfo.breakdown.map((item) => {
          if (item.discipline !== discipline) return item;
          if (item.usedVisits >= item.totalVisits) return item;
          return { ...item, usedVisits: item.usedVisits + 1 };
        });

        const newTotalUsed = updatedBreakdown.reduce((sum, item) => sum + item.usedVisits, 0);

        const newTx: WalletTransaction = {
          id: "tx-" + Date.now(),
          date: today,
          description: `${discipline} Visit Check-In (${pt.packageInfo.packageName})`,
          amount: 1500,
          type: "debit",
        };

        return {
          ...pt,
          walletTransactions: [newTx, ...pt.walletTransactions],
          packageInfo: {
            ...pt.packageInfo,
            usedSessions: newTotalUsed,
            breakdown: updatedBreakdown,
          },
        };
      })
    );
  };

  const addPrescription = (
    patientId: string,
    drugName: string,
    dosage: string,
    frequency: string,
    notes: string
  ) => {
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        const today = new Date().toISOString().split("T")[0];
        const newRx: MedicationRx = {
          id: "m-" + Date.now(),
          drugName,
          dosage,
          frequency,
          prescribedBy: currentPersona.name,
          notes,
          date: today,
          status: "Pending",
        };
        return {
          ...pt,
          medications: [newRx, ...pt.medications],
        };
      })
    );
  };

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  const login = (newRole: RoleType) => {
    setRole(newRole);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const addNewPatient = (data: {
    name: string;
    age: string;
    gender: string;
    diagnosis: string;
    dsm5Code?: string;
    icd11Code?: string;
    initialWallet?: number;
  }): Patient => {
    const today = new Date().toISOString().split("T")[0];
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newId = "pt-" + Date.now();
    const newUhid = `PLUS-2026-${randomNum}`;
    const newAbha = `91-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-5821`;

    const newPatientRecord: Patient = {
      id: newId,
      name: data.name,
      age: data.age,
      gender: data.gender,
      uhid: newUhid,
      abhaId: newAbha,
      photo: "https://images.unsplash.com/photo-1543332164-6e82f355badc?w=150&auto=format&fit=crop&q=80",
      diagnosis: data.diagnosis || "Autism Spectrum Disorder (Level 2 Support Required)",
      dsm5Code: data.dsm5Code || "299.00 (Autism Spectrum Disorder)",
      icd11Code: data.icd11Code || "6A02.0 (Autism Spectrum Disorder)",
      walletBalance: data.initialWallet || 25000,
      walletTransactions: [
        { id: "tx-" + Date.now(), date: today, description: "Initial Patient Registration Wallet Deposit", amount: data.initialWallet || 25000, type: "credit" },
      ],
      consultationRequest: {
        status: "Routine Progress Review",
        requestedBy: "Registration Desk",
        date: today,
        reason: "Newly registered patient at PLUS+ HEALTH Autism Centre.",
      },
      screening: [
        { id: "scr-" + Date.now(), toolName: "M-CHAT-R/F", score: "6 / 20", riskLevel: "High Risk", date: today, clinician: currentPersona.name },
      ],
      goals: [
        { id: "g-" + Date.now(), discipline: "Speech", title: "Initiate joint attention & 2-word communication requests", targetDate: "2026-11-30", progress: 20, status: "In Progress" },
        { id: "g-" + (Date.now() + 1), discipline: "Occupational Therapy", title: "Sensory integration bin tolerance & motor regulation", targetDate: "2026-12-15", progress: 15, status: "In Progress" },
      ],
      medications: [],
      abaTrials: [
        { date: "Aug 15", trialCount: 15, successRate: 40, targetSkill: "Baseline Skill Assessment" },
      ],
      packageInfo: {
        packageName: "Longitudinal Multidisciplinary Care & Intervention Plan (36 Sessions)",
        totalSessions: 36,
        usedSessions: 0,
        expiryDate: "2027-02-28",
        breakdown: [
          { discipline: "Speech", totalVisits: 12, usedVisits: 0, assignedTherapist: "Rahul Verma (SLP)" },
          { discipline: "Occupational Therapy", totalVisits: 12, usedVisits: 0, assignedTherapist: "Sunita Deshmukh (OT)" },
          { discipline: "ABA Therapy", totalVisits: 10, usedVisits: 0, assignedTherapist: "Ankit Mehta (BCBA)" },
          { discipline: "School Visit", totalVisits: 2, usedVisits: 0, assignedTherapist: "Sunita Rao (Special Educator)" },
        ],
      },
      schoolFeedback: [],
      homeExercises: [
        { id: "he-" + Date.now(), title: "Baseline Joint Attention Routine (10 mins/day)", videoUrl: "", completed: false },
      ],
    };

    setPatients((prev) => [newPatientRecord, ...prev]);
    setSelectedPatientId(newId);
    return newPatientRecord;
  };

  const addClinicalNote = (
    patientId: string,
    note: Omit<ClinicalNote, "id" | "date" | "doctorName">
  ) => {
    const today = new Date().toISOString().split("T")[0];
    const newNoteRecord: ClinicalNote = {
      id: "cn-" + Date.now(),
      date: today,
      doctorName: currentPersona.name,
      ...note,
    };

    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        const updatedNotes = [newNoteRecord, ...(pt.clinicalNotes || [])];
        return {
          ...pt,
          dsm5Code: note.dsm5Code || pt.dsm5Code,
          icd11Code: note.icd11Code || pt.icd11Code,
          clinicalNotes: updatedNotes,
        };
      })
    );
  };

  const requestConsultation = (
    patientId: string,
    reason: string,
    paymentMethod: "wallet" | "online",
    fee: number = 1500
  ) => {
    const today = new Date().toISOString().split("T")[0];
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;

        let updatedWallet = pt.walletBalance;
        let updatedTxs = pt.walletTransactions;

        if (paymentMethod === "wallet") {
          updatedWallet = Math.max(0, pt.walletBalance - fee);
          const newTx: WalletTransaction = {
            id: "tx-" + Date.now(),
            date: today,
            description: `Doctor Consultation Fee (Wallet Deduction)`,
            amount: fee,
            type: "debit",
          };
          updatedTxs = [newTx, ...pt.walletTransactions];
        } else {
          const newTx: WalletTransaction = {
            id: "tx-" + Date.now(),
            date: today,
            description: `Doctor Consultation Fee (Online Paid)`,
            amount: fee,
            type: "credit",
          };
          updatedTxs = [newTx, ...pt.walletTransactions];
        }

        const newRequest: ConsultationRequest = {
          status: "Parent Follow-Up Requested",
          requestedBy: `${currentPersona.name} (Caregiver)`,
          date: today,
          reason: `${reason} [Payment: ${paymentMethod === "wallet" ? "Wallet Deducted ₹" + fee : "Online Paid ₹" + fee}]`,
        };

        return {
          ...pt,
          consultationRequest: newRequest,
          walletBalance: updatedWallet,
          walletTransactions: updatedTxs,
        };
      })
    );
  };

  const recommendPackageAdvice = (
    patientId: string,
    packageName: string,
    breakdown: DisciplineVisitBreakdown[],
    totalPrice: number,
    notes: string
  ) => {
    const today = new Date().toISOString().split("T")[0];
    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        return {
          ...pt,
          recommendedPackage: {
            packageName,
            breakdown,
            totalPrice,
            notes,
            date: today,
          },
        };
      })
    );
  };

  const loginWithCredentials = (
    emailInput: string,
    passwordInput: string
  ): { success: boolean; role?: RoleType; redirectUrl?: string; error?: string } => {
    const cleanEmail = emailInput.trim().toLowerCase();
    const user = USER_CREDENTIALS[cleanEmail];

    if (user && user.password === passwordInput) {
      setRole(user.role);
      setCurrentCentreId(user.centreId);
      if (user.persona) {
        setCustomPersona(user.persona);
      }
      const firstPt = patients.find((p) => p.centreId === user.centreId);
      if (firstPt) {
        setSelectedPatientId(firstPt.id);
      }
      setIsAuthenticated(true);
      return { success: true, role: user.role, redirectUrl: user.redirectUrl };
    }

    return {
      success: false,
      error: "Invalid email or password. Please use standard role credentials.",
    };
  };

  const createPharmacyInvoice = (
    patientId: string,
    items: Array<{ name: string; batchNo: string; hsnCode: string; qty: number; unitPrice: number }>,
    paymentMethod: "wallet" | "cash"
  ): PharmacyInvoice => {
    const pt = patients.find((p) => p.id === patientId) || selectedPatient;
    const today = new Date().toISOString().split("T")[0];
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const lineItems: PharmacyInvoiceLineItem[] = items.map((i) => ({
      name: i.name,
      batchNo: i.batchNo,
      hsnCode: i.hsnCode || "3004",
      qty: i.qty,
      unitPrice: i.unitPrice,
      lineTotal: i.qty * i.unitPrice,
    }));

    const subtotal = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const cgst = Math.round(subtotal * 0.06);
    const sgst = Math.round(subtotal * 0.06);
    const grandTotal = subtotal + cgst + sgst;

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newInvoice: PharmacyInvoice = {
      id: "inv-" + Date.now(),
      invoiceNo: `INV-PH-2026-${randomNum}`,
      date: today,
      time: timeStr,
      patientId: pt.id,
      patientName: pt.name,
      uhid: pt.uhid,
      abhaId: pt.abhaId,
      doctorName: "Dr. Priya Nair",
      items: lineItems,
      subtotal,
      cgst,
      sgst,
      grandTotal,
      paymentMode: paymentMethod === "wallet" ? "Caregiver Digital Wallet" : "Cash / UPI",
    };

    // Auto-deduct inventory stock
    setPharmacyInventory((prev) =>
      prev.map((invItem) => {
        const billedItem = items.find((i) => i.name.toLowerCase().includes(invItem.name.toLowerCase()) || invItem.name.toLowerCase().includes(i.name.toLowerCase()));
        if (billedItem) {
          return { ...invItem, stockQty: Math.max(0, invItem.stockQty - billedItem.qty) };
        }
        return invItem;
      })
    );

    // If wallet payment, deduct wallet balance and log transaction
    if (paymentMethod === "wallet") {
      setPatients((prev) =>
        prev.map((p) => {
          if (p.id !== pt.id) return p;
          const newTx: WalletTransaction = {
            id: "tx-" + Date.now(),
            date: today,
            description: `Pharmacy Tax Invoice (${newInvoice.invoiceNo})`,
            amount: grandTotal,
            type: "debit",
          };
          return {
            ...p,
            walletBalance: Math.max(0, p.walletBalance - grandTotal),
            walletTransactions: [newTx, ...p.walletTransactions],
          };
        })
      );
    }

    setPharmacyInvoices((prev) => [newInvoice, ...prev]);
    return newInvoice;
  };

  const restockPharmacyItem = (itemId: string, addQty: number) => {
    setPharmacyInventory((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, stockQty: item.stockQty + addQty } : item
      )
    );
  };

  const onboardNewCentre = (
    data: Omit<RehabCentreTenant, "id" | "mrr" | "patientCount" | "therapistCount">
  ): RehabCentreTenant => {
    const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const newCentre: RehabCentreTenant = {
      id: slug + "-" + Date.now(),
      ...data,
      mrr: data.subscriptionTier === "Enterprise Hospital" ? 85000 : 45000,
      patientCount: 0,
      therapistCount: 0,
    };
    setCentres((prev) => [...prev, newCentre]);
    setCurrentCentreId(newCentre.id);
    return newCentre;
  };

  const addRehabEvaluation = (
    patientId: string,
    evalData: Omit<RehabEvaluationRecord, "id" | "date">
  ) => {
    const today = new Date().toISOString().split("T")[0];
    const newRecord: RehabEvaluationRecord = {
      id: "eval-" + Date.now(),
      date: today,
      ...evalData,
    };

    setPatients((prev) =>
      prev.map((pt) => {
        if (pt.id !== patientId) return pt;
        const existing = pt.rehabEvaluations || [];
        return {
          ...pt,
          rehabEvaluations: [newRecord, ...existing],
        };
      })
    );
  };

  const addNewPharmacyItem = (item: Omit<PharmacyInventoryItem, "id">) => {
    const newItem: PharmacyInventoryItem = {
      id: "inv-" + Date.now(),
      ...item,
    };
    setPharmacyInventory((prev) => [newItem, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        currentPersona,
        switchPersona,
        patients,
        selectedPatientId,
        selectedPatient,
        selectPatient,
        therapists,
        isAuthenticated,
        login,
        loginWithCredentials,
        logout,
        logABATrial,
        updateGoalProgress,
        recordDeduction,
        addSchoolFeedback,
        toggleHomeExercise,
        topUpWallet,
        orderCarePackage,
        dispensePrescription,
        onboardTherapist,
        createCustomBundle,
        recordDisciplineVisitDeduction,
        addPrescription,
        addNewPatient,
        addClinicalNote,
        requestConsultation,
        recommendPackageAdvice,
        centres,
        currentCentreId,
        currentCentre,
        switchCentre,
        onboardNewCentre,
        addRehabEvaluation,
        pharmacyInventory,
        pharmacyInvoices,
        createPharmacyInvoice,
        restockPharmacyItem,
        addNewPharmacyItem,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};









export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
};

