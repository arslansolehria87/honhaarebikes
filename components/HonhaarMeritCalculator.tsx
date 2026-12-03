"use client";

import React, { useState } from "react";
import { Calculator, CheckCircle2, AlertTriangle, Share2, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function HonhaarMeritCalculator() {
  const [matricPct, setMatricPct] = useState("85");
  const [interPct, setInterPct] = useState("82");
  const [semesterType, setSemesterType] = useState<"first" | "continuing">("first");
  const [cgpa, setCgpa] = useState("3.40");
  const [income, setIncome] = useState("150000");
  const [hasDomicile, setHasDomicile] = useState(true);

  const m = Math.min(100, Math.max(0, parseFloat(matricPct) || 0));
  const i = Math.min(100, Math.max(0, parseFloat(interPct) || 0));
  const g = Math.min(4, Math.max(0, parseFloat(cgpa) || 0));
  const inc = Math.max(0, parseFloat(income) || 0);

  // Estimated PHEC-aligned merit calculation
  const cgpaPct = (g / 4.0) * 100;
  const meritScore =
    semesterType === "first"
      ? m * 0.3 + i * 0.7
      : m * 0.25 + i * 0.45 + cgpaPct * 0.3;

  const isIncomeOk = inc > 0 && inc <= 350000;
  const isCgpaOk = semesterType === "first" || g >= 2.5;
  const isEligible = hasDomicile && isIncomeOk && isCgpaOk && m >= 50 && i >= 50;

  let tierLabel = "Borderline — Keep Documents Ready";
  let tierColor = "text-amber-700 bg-amber-50 border-amber-200";
  if (!isEligible) {
    tierLabel = "Not Eligible (Check Income / Domicile / CGPA)";
    tierColor = "text-red-700 bg-red-50 border-red-200";
  } else if (meritScore >= 82) {
    tierLabel = "Strong Merit Chance (High Priority Tier)";
    tierColor = "text-green-700 bg-green-50 border-green-200";
  } else if (meritScore >= 72) {
    tierLabel = "Competitive Merit Score (Eligible)";
    tierColor = "text-emerald-700 bg-emerald-50 border-emerald-200";
  }

  const shareText = encodeURIComponent(
    `Maine CM Punjab Honhaar Scholarship 2026 par apna Merit Score (${meritScore.toFixed(
      2
    )}%) check kar liya hai! Apna merit aur eligibility yahan 1 click me check karein: https://honhaarebikes.vercel.app/honhaar-scholarship-2026/`
  );

  return (
    <Card className="border-2 border-gov-primary/20 shadow-md overflow-hidden">
      <CardHeader className="bg-gov-primary text-white">
        <div className="flex items-center gap-2.5">
          <Calculator className="h-6 w-6 text-gov-gold shrink-0" />
          <div>
            <CardTitle className="text-white text-xl">
              Honhaar Scholarship 2026 — Merit &amp; Eligibility Calculator
            </CardTitle>
            <p className="text-xs text-white/85 mt-1">
              Apne Matric, FSc/Inter aur CGPA marks daal kar 1 second me apna estimated merit aggregate aur eligibility check karein.
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
              Matric Percentage (%)
            </label>
            <Input
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={matricPct}
              onChange={(e) => setMatricPct(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
              Inter / FSc Percentage (%)
            </label>
            <Input
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={interPct}
              onChange={(e) => setInterPct(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
              Monthly Family Income (PKR)
            </label>
            <Input
              type="number"
              min="0"
              step="5000"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
            />
            <span className="text-[11px] text-gray-500">Limit: Below Rs. 350,000/month</span>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
              Current Semester
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSemesterType("first")}
                className={`rounded-md border px-2 py-2 text-xs font-semibold ${
                  semesterType === "first"
                    ? "bg-gov-primary text-white border-gov-primary"
                    : "bg-gov-surface text-gov-text border-gov-border"
                }`}
              >
                1st Semester
              </button>
              <button
                type="button"
                onClick={() => setSemesterType("continuing")}
                className={`rounded-md border px-2 py-2 text-xs font-semibold ${
                  semesterType === "continuing"
                    ? "bg-gov-primary text-white border-gov-primary"
                    : "bg-gov-surface text-gov-text border-gov-border"
                }`}
              >
                2nd - 8th Sem
              </button>
            </div>
          </div>

          {semesterType === "continuing" && (
            <div>
              <label className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                Current CGPA (Out of 4.0)
              </label>
              <Input
                type="number"
                min="0"
                max="4"
                step="0.01"
                value={cgpa}
                onChange={(e) => setCgpa(e.target.value)}
              />
            </div>
          )}

          <div className="flex items-center pt-5">
            <label className="flex items-center gap-2 text-sm font-medium text-black cursor-pointer">
              <input
                type="checkbox"
                checked={hasDomicile}
                onChange={(e) => setHasDomicile(e.target.checked)}
                className="h-4 w-4 accent-gov-primary"
              />
              Punjab Domicile Holder
            </label>
          </div>
        </div>

        {/* Live Result Box */}
        <div className={`rounded-xl border p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${tierColor}`}>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              {isEligible ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertTriangle className="h-4 w-4 shrink-0" />
              )}
              <span>{tierLabel}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-3xl font-extrabold">
                {meritScore.toFixed(2)}%
              </span>
              <span className="text-xs font-semibold opacity-80">
                Estimated Merit Aggregate
              </span>
            </div>
            <p className="text-xs opacity-90">
              {isEligible
                ? "Aap 100% Tuition Fee Coverage ke basic criteria par pooray utarte hain."
                : "Eligibility ke liye Punjab Domicile, Monthly Income <= Rs 350,000 aur kam az kam 2.5 CGPA zaroori hai."}
            </p>
          </div>

          <Button asChild className="bg-[#25D366] hover:bg-[#1ebd59] text-white shrink-0">
            <a
              href={`https://wa.me/?text=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Share2 className="h-4 w-4" />
              Share with Classmates on WhatsApp
            </a>
          </Button>
        </div>

        <p className="text-[11px] text-gray-500 flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-gov-gold shrink-0" />
          Note: Yeh ek educational merit estimator hai. Final merit list PHEC aur aapki university ki official verification ke mutabiq jari hoti hai.
        </p>
      </CardContent>
    </Card>
  );
}
