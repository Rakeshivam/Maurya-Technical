"use client";

import { CheckCircle2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CAMPUS_INFO } from "@/data/campus-data";

interface InquiryModalProps {
  open: boolean;
  defaultTrack?: string;
  onClose: () => void;
}

const TRACK_OPTIONS = [
  "45 Days / 6 Weeks (₹4,000)",
  "6 Months Career Program (₹18,000)",
  "B.Tech / M.Tech / MBA (₹4k – ₹5k)",
  "Software, AI & Cloud",
  "Mechanical & Industrial CAD",
  "VLSI, Civil BIM & Fashion",
];

function resolveTrackOption(input?: string): string {
  if (!input) return TRACK_OPTIONS[1];
  if (TRACK_OPTIONS.includes(input)) return input;
  const normalized = input.toLowerCase();
  const match = TRACK_OPTIONS.find((opt) =>
    opt.toLowerCase().includes(normalized.slice(0, 10))
  );
  return match ?? TRACK_OPTIONS[1];
}

export function InquiryModal({
  open,
  defaultTrack,
  onClose,
}: InquiryModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [track, setTrack] = useState(() => resolveTrackOption(defaultTrack));
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTrack(resolveTrackOption(defaultTrack));
    setError("");
    setSubmitted(false);
  }, [defaultTrack, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Apply for Batch or Free Demo"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-red-600">
              Maurya Technical Admissions
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">
              Book Free Demo Class
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application form"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-200"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <div className="space-y-1">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                Callback Request Confirmed
              </h3>
              <p className="text-sm text-slate-700">
                Thank you, <span className="font-semibold">{name}</span>. Our Alambagh
                counselor will call you on <span className="font-semibold">{phone}</span> for{" "}
                <span className="font-semibold">{track}</span>.
              </p>
            </div>
            <div className="flex flex-col gap-2 pt-2 sm:flex-row">
              <Button
                href={`${CAMPUS_INFO.whatsappHref}?text=${encodeURIComponent(
                  `Hi Maurya Technical, I am ${name} (${phone}) interested in ${track}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                Confirm on WhatsApp
              </Button>
              <Button variant="frost" onClick={onClose} className="w-full">
                Done
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label htmlFor="applicant-name" className="block text-xs font-bold text-slate-700">
                Student / Applicant Name
              </label>
              <input
                id="applicant-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aditya Verma"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-red-600 focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="applicant-phone" className="block text-xs font-bold text-slate-700">
                10-Digit Mobile / WhatsApp Number
              </label>
              <input
                id="applicant-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-red-600 focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="applicant-track" className="block text-xs font-bold text-slate-700">
                Preferred Batch / Track
              </label>
              <select
                id="applicant-track"
                value={track}
                onChange={(e) => setTrack(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-red-600 focus:bg-white"
              >
                {TRACK_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" className="w-full">
              Request Callback &amp; Syllabus
            </Button>

            <p className="text-center text-[11px] text-slate-500">
              VIP Rd, Alambagh HQ • Open Daily 9 AM – 9 PM • Direct helpline {CAMPUS_INFO.phoneDisplay}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
