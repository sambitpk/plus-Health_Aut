# PLUS+ HEALTH Autism Centre of Excellence - Knowledge & Development Log

This document records the architectural decisions, clinical requirements, handwritten review notes, brand guidelines, and implementation steps for the **PLUS+ HEALTH Autism Centre of Excellence** platform.

---

## 1. Overview & Vision

**PLUS+ HEALTH Autism Centre of Excellence** is a comprehensive, digital healthcare platform designed to manage the full pediatric autism care journey—from early screening and multidisciplinary diagnosis to long-term developmental outcomes, school collaboration, and package billing.

Rather than acting as a standard hospital software module, PLUS+ HEALTH serves as the digital backbone uniting:
* Developmental Pediatricians & Neurologists
* Child Psychologists & Neuropsychologists
* Speech & Language Pathologists
* Occupational Therapists & Sensory Integration Specialists
* ABA Therapists & Behavioral Specialists
* Special Educators & Schools
* Parents & Caregivers

---

## 2. Clinical Requirements & Handwritten Review Notes

Extracted from printed specification documents and handwritten clinical review notes in `Docs/`:

### A. Handwritten Additions Incorporated
1. **ASD Definition**: Explicitly documented as **Autism Spectrum Disorder**.
2. **Multidisciplinary Assessment Enhancements**:
   * **Neuropsychological Assessment**: Added dedicated profile evaluating joint attention, executive functioning, and cognitive flexibility.
   * **Neurological Evaluation**: Added pediatric neurology tab tracking EEG (Electroencephalogram) records, cranial nerve exams, and motor reflexes.
   * **Dual Diagnostic Codification**: Dual support for **DSM-5** (e.g., 299.00 Level 2 ASD) and **WHO ICD-11** (e.g., 6A02.0 ASD without ID, with impaired functional language).
3. **Therapy Management Enhancements**:
   * **Pharmacotherapy / Medication Management**: Added active medication prescription tracking ("Medication if required", e.g., Melatonin for sleep latency).

---

## 3. Brand Identity & Visual System

* **Official Logo**: Embedded from `public/logo.png`.
  * Text **"plus"**: Turquoise Teal (`#00D2B6` / `#00B39B`).
  * Symbol **"+"**: Royal Electric Blue (`#0011FF` / `#2563EB`).
* **UI Theme**: **Clean Modern Light Mode**:
  * Canvas Background: Crisp Off-White (`#F8FAFC` / `#FFFFFF`).
  * Cards & Panels: Pure White (`#FFFFFF`) with subtle slate borders (`#E2E8F0` / `#CBD5E1`) and soft ambient shadows (`shadow-sm` / `shadow-md`).
  * Primary Text: Deep Slate (`#0F172A` / `#1E293B`).
  * Secondary Text: Muted Slate (`#64748B` / `#475569`).
  * Primary Action Gradient: Royal Violet to Electric Blue (`from-violet-600 to-indigo-600`).
  * Clinical Status Colors:
    * **Confirmed / Success**: Emerald Green (`#10B981` / `#059669`).
    * **High Risk / Flagged**: Coral Rose (`#F43F5E` / `#E11D48`).
    * **Moderate Risk / Warning**: Amber (`#F59E0B` / `#D97706`).

---

## 4. Key Platform Modules Built

1. **Single Login & Role Switcher (`/`)**:
   * Persona launcher enabling 1-click login as **Doctor**, **Speech/OT Therapist**, **ABA Specialist**, **Parent**, **Special Educator**, or **Admin**.
   * Top bar pill allows switching roles dynamically on any page without logging out.

2. **Early Screening Engine (`/dashboard/screening`)**:
   * Automated **M-CHAT-R/F** screening questionnaire runner with real-time risk score calculation (Low, Moderate, High) and instant clinical triggers.

3. **Multidisciplinary EMR & ICD-11 Engine (`/dashboard/emr`)**:
   * Tabbed EMR: Birth/NICU History, Speech Pathology, OT & Sensory Profile, Neuropsychological Assessment, Neurological Evaluation, and DSM-5 + ICD-11 Codification.

4. **Therapy Planning & SMART Goals (`/dashboard/therapy-planning`)**:
   * Interactive milestone sliders (0–100%) and medication prescription logger.

5. **Digital ABA Logger (`/dashboard/aba-logger`)**:
   * Live trial-by-trial recorder (**SUCCESS +** / **INCORRECT -**), prompt hierarchy selector, ABC behavior logger, and live Recharts skill mastery curve.

6. **Parent & School Collaboration Portals (`/dashboard/parent-portal` & `/dashboard/school-iep`)**:
   * Video exercise library, homework checklist, package balance meter, IEP accommodation targets, and teacher observation logs.

7. **Enterprise Billing & Registry (`/dashboard/billing` & `/dashboard/registry`)**:
   * Session check-in deduction simulator, tariff master, and outcome benchmarking charts across patient cohorts.

---

## 5. Technology Stack & Deployment Instructions

* **Framework**: Next.js 16 (App Router) + TypeScript + React 19.
* **Styling**: Tailwind CSS v4 + Lucide Icons + Custom Light Glassmorphism.
* **Charting**: Recharts 3.x.
* **Local Run**: `npm run dev` (Listening on `http://localhost:3001`).
* **Production Build**: `npm run build`.
* **Vercel Hosting**: `npx vercel` (Zero-config deployment ready).
