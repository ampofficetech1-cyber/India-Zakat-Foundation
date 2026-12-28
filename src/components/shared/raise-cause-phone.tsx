"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  IdCard,
  Landmark,
  ShieldCheck,
  Upload,
  Users,
} from "lucide-react";

import { raiseACauseSteps } from "@/lib/data/site-content";
import { cn } from "@/lib/utils";

function PhoneScreen({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="flex h-full flex-col justify-between">
        <div>
          <p className="text-xs font-bold text-[#14283F]">1. Basic Details</p>
          <p className="mt-0.5 text-[10px] text-slate-500">
            Tell donors what you&apos;re raising Zakat for.
          </p>

          <div className="mt-4 space-y-3">
            <div>
              <p className="text-[10px] font-medium text-slate-500">Cause Title *</p>
              <div className="mt-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#14283F]">
                Sponsor Zainab&apos;s Full-Year Education
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="text-[10px] font-medium text-slate-500">Category *</p>
                <div className="mt-1 flex items-center justify-between rounded-lg bg-[#F5F7FA] px-2.5 py-1.5 text-[11px] font-medium text-[#14283F]">
                  <span>Education</span>
                  <ChevronDown className="h-3 w-3 text-slate-400" />
                </div>
              </div>
              <div>
                <p className="text-[10px] font-medium text-slate-500">Amount *</p>
                <div className="mt-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-[#14283F]">
                  ₹ 2,50,000
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="text-[10px] font-medium text-slate-500">Zakat Eligible? *</p>
                <div className="mt-1 flex items-center justify-between rounded-lg bg-[#16734B]/10 px-2.5 py-1.5 text-[11px] font-semibold text-[#16734B]">
                  <span>Yes</span>
                  <ChevronDown className="h-3 w-3" />
                </div>
              </div>
              <div>
                <p className="text-[10px] font-medium text-slate-500">Donations Until *</p>
                <div className="mt-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-medium text-[#14283F]">
                  30 Apr 2027
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 bg-[#F5F7FA] px-2.5 py-2 text-[10px] text-slate-600">
              <Upload className="h-3.5 w-3.5 text-[#16734B]" />
              <span>Cover image uploaded (JPG)</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <div className="rounded-xl border border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-600">
            Save Draft
          </div>
          <div className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#F5C518] py-2 text-[11px] font-bold text-[#14283F] shadow-soft">
            Save &amp; Continue <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="flex h-full flex-col justify-between">
        <div>
          <p className="text-xs font-bold text-[#14283F]">2. Beneficiary &amp; Bank Details</p>
          <p className="mt-0.5 text-[10px] text-slate-500">
            Beneficiary info and institution/vendor bank account.
          </p>

          <div className="mt-4 space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-[#F5F7FA] p-2">
                <p className="text-[9px] text-slate-500">Raising Cause For</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#14283F]">Someone Else</p>
              </div>
              <div className="rounded-lg bg-[#F5F7FA] p-2">
                <p className="text-[9px] text-slate-500">Orphan?</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#16734B]">Yes</p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 p-2.5 text-[11px]">
              <p className="text-[9px] text-slate-500">Full Name (as on Aadhaar)</p>
              <p className="font-semibold text-[#14283F]">Zainab Fatima Shaikh</p>
              <p className="mt-0.5 text-[10px] text-slate-500">Mumbai, Maharashtra · 400008</p>
            </div>

            <div className="rounded-xl border border-[#16734B]/20 bg-[#16734B]/5 p-2.5">
              <p className="flex items-center gap-1 text-[10px] font-bold text-[#16734B]">
                <Landmark className="h-3 w-3" /> Institution Bank Details
              </p>
              <p className="mt-1 text-[11px] font-semibold text-[#14283F]">
                Noor High School Trust A/C
              </p>
              <p className="text-[10px] text-slate-500">IFSC: SBIN0001234 · Bank Proof ✓</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1 rounded-xl bg-[#F5C518] py-2 text-[11px] font-bold text-[#14283F] shadow-soft">
          Save &amp; Continue <ChevronRight className="h-3.5 w-3.5" />
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="flex h-full flex-col justify-between">
        <div>
          <p className="text-xs font-bold text-[#14283F]">3. References</p>
          <p className="mt-0.5 text-[10px] text-slate-500">
            Our team contacts these references to verify the cause.
          </p>

          <div className="mt-4 space-y-3">
            <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-3">
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-[#16734B]">
                <Landmark className="h-3 w-3" /> Local Masjid
              </p>
              <div className="mt-2 space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-500">Masjid</span>
                  <span className="font-semibold text-[#14283F]">Jama Masjid, Byculla</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Imam Sahab</span>
                  <span className="font-semibold text-[#14283F]">Maulana Tariq</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Mobile</span>
                  <span className="font-medium text-[#14283F]">+91 98765 •••••</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-3">
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-[#14283F]">
                <Users className="h-3 w-3 text-[#16734B]" /> Other Reference
              </p>
              <div className="mt-2 space-y-1 text-[11px]">
                <p className="font-semibold text-[#14283F]">Salma Ansari</p>
                <p className="text-[10px] text-slate-500">School Teacher · +91 98201 •••••</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1 rounded-xl bg-[#F5C518] py-2 text-[11px] font-bold text-[#14283F] shadow-soft">
          Save &amp; Continue <ChevronRight className="h-3.5 w-3.5" />
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-[#14283F]">4. Documents</p>
            <span className="rounded-full bg-[#16734B]/10 px-2 py-0.5 text-[9px] font-bold text-[#16734B]">
              3/3 mandatory
            </span>
          </div>
          <p className="mt-0.5 text-[10px] text-slate-500">
            Category-based checklist · PDF, DOC, JPG, PNG (max 5 MB).
          </p>

          <ul className="mt-4 space-y-2">
            {[
              { name: "School Admission Letter", required: true },
              { name: "Official Fee Structure", required: true },
              { name: "Income / Need Proof", required: true },
              { name: "Others (Supporting Doc)", required: false },
            ].map((doc) => (
              <li
                key={doc.name}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#F5F7FA] px-2.5 py-2 text-[11px]"
              >
                <span className="flex items-center gap-1.5 font-medium text-[#14283F]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#16734B]" />
                  <span className="truncate">{doc.name}</span>
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase",
                    doc.required ? "bg-red-500/10 text-red-600" : "bg-slate-200 text-slate-600"
                  )}
                >
                  {doc.required ? "Mandatory" : "Optional"}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1 rounded-xl bg-[#F5C518] py-2 text-[11px] font-bold text-[#14283F] shadow-soft">
          Save &amp; Continue <ChevronRight className="h-3.5 w-3.5" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <p className="text-xs font-bold text-[#14283F]">5. KYC Details &amp; Declarations</p>
        <p className="mt-0.5 text-[10px] text-slate-500">
          Beneficiary Aadhaar and 3 mandatory consents.
        </p>

        <div className="mt-3.5 space-y-2.5">
          <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-[#F5F7FA] px-3 py-2">
            <div className="flex items-center gap-2">
              <IdCard className="h-4 w-4 text-[#16734B]" />
              <div>
                <p className="text-[9px] text-slate-500">Aadhaar Card *</p>
                <p className="text-[11px] font-semibold text-[#14283F]">1234 5678 9012</p>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-[#16734B]">Uploaded ✓</span>
          </div>

          <div className="space-y-1.5">
            {[
              "Sharing Aadhaar willingly for verification",
              "Consent to pay school / hospital / vendor directly",
              "Agree to IndiaZakat.com Declaration document",
            ].map((consent) => (
              <div
                key={consent}
                className="flex items-start gap-2 rounded-lg border border-[#16734B]/25 bg-[#16734B]/5 px-2.5 py-1.5 text-[10px] leading-snug text-[#14283F]"
              >
                <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-[#16734B] text-white">
                  <Check className="h-2.5 w-2.5" />
                </span>
                <span>{consent}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-1.5 rounded-xl bg-[#F5C518] py-2.5 text-xs font-bold text-[#14283F] shadow-soft">
        <ShieldCheck className="h-4 w-4" /> Submit Cause
      </div>
    </div>
  );
}

export function RaiseCausePhone({
  activeStep,
  onSelectStep,
}: {
  activeStep: number;
  onSelectStep: (step: number) => void;
}) {
  return (
    <div className="relative w-full max-w-[295px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[3.5rem] bg-primary/15 blur-2xl"
      />

      {/* Physical side buttons */}
      <span aria-hidden className="absolute -left-[3px] top-24 h-7 w-[3px] rounded-l-sm bg-slate-700" />
      <span aria-hidden className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l-sm bg-slate-700" />
      <span aria-hidden className="absolute -left-[3px] top-52 h-12 w-[3px] rounded-l-sm bg-slate-700" />
      <span aria-hidden className="absolute -right-[3px] top-40 h-16 w-[3px] rounded-r-sm bg-slate-700" />

      {/* Metallic outer rim + dark bezel */}
      <div className="relative rounded-[3.2rem] bg-gradient-to-b from-slate-600 via-slate-800 to-slate-700 p-[3px] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.45)]">
        <div className="rounded-[3rem] bg-[#090D16] p-2.5">
          {/* Tall smartphone screen (9:19.5 proportions) */}
          <div className="flex h-[540px] flex-col overflow-hidden rounded-[2.45rem] bg-secondary">
            {/* Mobile status bar + Dynamic Island */}
            <div className="flex items-center justify-between px-5 pb-2 pt-3 text-[10px] font-semibold text-white/90">
              <span>9:41</span>
              <div className="flex h-5 w-24 items-center justify-end rounded-full bg-black px-2">
                <span className="h-2 w-2 rounded-full bg-slate-800 ring-1 ring-slate-700" />
              </div>
              <div className="flex items-center gap-1" aria-hidden>
                <span className="h-2 w-0.5 rounded-full bg-white/80" />
                <span className="h-2.5 w-0.5 rounded-full bg-white/80" />
                <span className="h-3 w-0.5 rounded-full bg-white" />
                <span className="ml-0.5 flex h-2.5 w-5 items-center rounded-[3px] border border-white/70 p-[1.5px]">
                  <span className="h-full w-3/4 rounded-[1px] bg-white" />
                </span>
              </div>
            </div>

            {/* App top bar with 1–5 step circles */}
            <div className="px-4 pb-4 pt-2">
              <div className="flex items-center justify-between text-[10px] font-medium text-white/70">
                <span className="inline-flex items-center gap-0.5">
                  <ChevronLeft className="h-3 w-3" /> BACK
                </span>
                <div className="flex items-center gap-1.5">
                  {raiseACauseSteps.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onSelectStep(idx)}
                      aria-label={`Preview step ${idx + 1}: ${s.title}`}
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold transition-all",
                        activeStep === idx
                          ? "bg-primary text-primary-foreground shadow-soft"
                          : "border border-white/25 text-white/60 hover:border-white/50"
                      )}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
                <span className="w-6" />
              </div>
            </div>

            {/* Inner white app sheet */}
            <div className="flex flex-1 flex-col justify-between rounded-t-[1.75rem] bg-white p-4 pb-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-1 flex-col"
                >
                  <PhoneScreen step={activeStep} />
                </motion.div>
              </AnimatePresence>

              {/* Bottom home indicator bar */}
              <div aria-hidden className="mx-auto mt-3 h-1 w-24 shrink-0 rounded-full bg-slate-900/20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
