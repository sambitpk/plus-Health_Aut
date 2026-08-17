"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import {
  Home as HomeIcon,
  Video,
  CheckCircle2,
  Calendar,
  CreditCard,
  Sparkles,
  PlayCircle,
  Clock,
  Plus,
  Stethoscope,
  Wallet,
  MessageSquareText,
  AlertCircle,
} from "lucide-react";

export default function ParentPortalPage() {
  const {
    selectedPatient,
    toggleHomeExercise,
    currentPersona,
    requestConsultation,
    orderCarePackage,
  } = useApp();

  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingReason, setBookingReason] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"wallet" | "online">("wallet");
  const [bookingSuccessAlert, setBookingSuccessAlert] = useState<string | null>(null);

  const completedCount = selectedPatient.homeExercises.filter((e) => e.completed).length;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingReason.trim()) return;

    requestConsultation(
      selectedPatient.id,
      bookingReason,
      paymentMethod,
      1500
    );

    setBookingSuccessAlert(
      `Appointment Request Sent to Doctor Queue! Payment method: ${
        paymentMethod === "wallet" ? "₹1,500 Deducted from Wallet" : "₹1,500 Online Paid"
      }`
    );
    setBookingReason("");
    setTimeout(() => {
      setBookingSuccessAlert(null);
      setShowBookingModal(false);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-emerald-700 font-bold uppercase tracking-wider mb-1">
            <HomeIcon className="w-4 h-4" />
            <span>Parent & Caregiver Engagement Hub</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Home Exercise Programs & Progress Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Caregiver: <strong className="text-slate-800 font-bold">{currentPersona.name}</strong> • Child: <strong className="text-teal-700 font-bold">{selectedPatient.name}</strong>
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowBookingModal(true)}
            className="px-4 py-2.5 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Doctor Consultation / Follow-Up</span>
          </button>
        </div>
      </div>

      {/* Doctor Package Advice Notification Card (If Doctor recommended a package) */}
      {selectedPatient.recommendedPackage && (
        <div className="p-5 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-sm flex items-center space-x-2">
              <Stethoscope className="w-5 h-5 text-teal-600" />
              <span>Doctor Care Package Recommendation</span>
            </span>
            <span className="text-[10px] bg-teal-100 text-teal-800 font-bold px-2 py-0.5 rounded">
              Prescribed {selectedPatient.recommendedPackage.date}
            </span>
          </div>
          <p className="text-xs text-teal-800 leading-relaxed font-medium">
            Doctor Advice: <strong>{selectedPatient.recommendedPackage.notes}</strong>
          </p>
          <div className="pt-2 border-t border-teal-200/80 flex items-center justify-between">
            <div>
              <span className="font-bold text-xs text-slate-900 block">
                {selectedPatient.recommendedPackage.packageName}
              </span>
              <span className="text-xs text-teal-700 font-extrabold">
                Total: ₹{selectedPatient.recommendedPackage.totalPrice.toLocaleString("en-IN")}
              </span>
            </div>
            <Link
              href="/dashboard/billing"
              className="px-4 py-2 rounded-xl bg-teal-700 text-white font-bold text-xs hover:bg-teal-800 transition-colors"
            >
              Order Doctor Recommended Package
            </Link>
          </div>
        </div>
      )}

      {/* Top Cards: Homework progress & Package Balance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Homework Progress Meter */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">
              Daily Home Completion
            </span>
            <div className="text-3xl font-extrabold text-emerald-700 mt-1">
              {completedCount} <span className="text-xs font-normal text-slate-400">/ {selectedPatient.homeExercises.length} Done</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Consistently logged by parent</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
        </div>

        {/* Package Session Balance */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">
              Care Visits Balance
            </span>
            <div className="text-2xl font-extrabold text-sky-700 mt-1">
              {selectedPatient.packageInfo.totalSessions - selectedPatient.packageInfo.usedSessions} Sessions Left
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Used {selectedPatient.packageInfo.usedSessions} of {selectedPatient.packageInfo.totalSessions} Total
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0">
            <CreditCard className="w-6 h-6 text-sky-600" />
          </div>
        </div>

        {/* Digital Wallet Card */}
        <div className="glass-card rounded-2xl p-5 border border-slate-200/90 bg-white flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">
              Caregiver Care Wallet
            </span>
            <div className="text-2xl font-extrabold text-teal-700 mt-1">
              ₹{selectedPatient.walletBalance.toLocaleString("en-IN")}
            </div>
            <Link href="/dashboard/billing" className="text-[11px] text-teal-700 font-bold hover:underline mt-1 block">
              Top-Up Balance ➔
            </Link>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0">
            <Wallet className="w-6 h-6 text-teal-600" />
          </div>
        </div>
      </div>

      {/* Home Video Guidance & Homework Checklist */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/90 bg-white space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <Video className="w-5 h-5 text-teal-600" />
            <span>Prescribed Home Therapy Videos & Checklist</span>
          </h2>
          <p className="text-xs text-slate-500">
            Watch therapist instructional videos and mark exercises completed daily
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {selectedPatient.homeExercises.map((ex) => (
            <div
              key={ex.id}
              className={`glass-card rounded-2xl p-4 border transition-all flex flex-col justify-between space-y-4 ${
                ex.completed ? "border-emerald-200 bg-emerald-50/50" : "border-slate-200/90 bg-white"
              }`}
            >
              <div className="space-y-3">
                {/* Video Demo Box */}
                <div className="aspect-video w-full rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center relative overflow-hidden group">
                  <PlayCircle className="w-12 h-12 text-teal-600 group-hover:scale-105 transition-transform cursor-pointer" />
                  <span className="absolute bottom-2 left-2 text-[10px] bg-slate-900/80 px-2 py-0.5 rounded text-white flex items-center space-x-1 font-medium">
                    <Clock className="w-3 h-3" />
                    <span>Therapist Video Guide</span>
                  </span>
                </div>

                <h3 className="text-xs font-bold text-slate-900 leading-snug">{ex.title}</h3>
              </div>

              <button
                onClick={() => toggleHomeExercise(selectedPatient.id, ex.id)}
                className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                  ex.completed
                    ? "bg-emerald-600 text-white shadow-2xs"
                    : "bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200/80"
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{ex.completed ? "Completed Today" : "Mark Completed"}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal: Book Doctor Consultation & Payment */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl max-w-md w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-teal-600" />
                <span>Book Doctor Consultation / Follow-Up</span>
              </h3>
              <button
                onClick={() => setShowBookingModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {bookingSuccessAlert && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 animate-pulse">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{bookingSuccessAlert}</span>
              </div>
            )}

            <form onSubmit={handleBookingSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-1">
                  Reason for Consultation / Follow-Up Note
                </label>
                <textarea
                  placeholder="e.g. Requesting medication review for bedtime sensory restlessness and speech progress check..."
                  value={bookingReason}
                  onChange={(e) => setBookingReason(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 font-medium focus:outline-none focus:border-teal-500"
                  rows={3}
                  required
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Select Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("wallet")}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      paymentMethod === "wallet"
                        ? "border-teal-500 bg-teal-50/70 text-teal-900 font-bold"
                        : "border-slate-200 bg-slate-50 text-slate-700 font-medium"
                    }`}
                  >
                    <div className="flex items-center space-x-1.5 mb-1">
                      <Wallet className="w-4 h-4 text-teal-600" />
                      <span>Caregiver Wallet</span>
                    </div>
                    <span className="text-[10px] text-teal-800">
                      Deduct ₹1,500 (Bal: ₹{selectedPatient.walletBalance})
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("online")}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      paymentMethod === "online"
                        ? "border-teal-500 bg-teal-50/70 text-teal-900 font-bold"
                        : "border-slate-200 bg-slate-50 text-slate-700 font-medium"
                    }`}
                  >
                    <div className="flex items-center space-x-1.5 mb-1">
                      <CreditCard className="w-4 h-4 text-sky-600" />
                      <span>Pay Online</span>
                    </div>
                    <span className="text-[10px] text-slate-500">
                      Pay ₹1,500 via Card/UPI
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl gradient-brand-btn text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <Calendar className="w-4 h-4" />
                <span>Confirm Appointment & Transmit Request</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
