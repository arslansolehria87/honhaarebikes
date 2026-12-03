"use client";

import React, { useState } from "react";
import { Bike, Calculator, Share2, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function EBikeCalculator() {
  const [bikeType, setBikeType] = useState<"electric" | "petrol">("electric");
  const [gender, setGender] = useState<"male" | "female">("female");
  const [months, setMonths] = useState<24 | 36>(36);

  // Representative CM Punjab E-Bike Phase 3 & Petrol Bike plans
  const isElectric = bikeType === "electric";
  const basePrincipal = isElectric ? 109000 : 116000;
  const subsidy = isElectric ? 70000 : 25000;
  const monthlyInstallment =
    isElectric && months === 36
      ? 3028
      : isElectric && months === 24
      ? 4542
      : !isElectric && months === 36
      ? 3222
      : 4833;

  const quotaText =
    gender === "female"
      ? "Special Female Student Quota (Pink / Black Scooty Priority)"
      : "Male Student Quota (Electric / Petrol Bike)";

  const shareText = encodeURIComponent(
    `CM Punjab E-Bike Phase 3 Plan: ${
      isElectric ? "Electric Bike" : "Petrol Bike"
    } sirf Rs. ${monthlyInstallment.toLocaleString()}/month (${months} months, 0% markup)! Apna plan yahan check karein: https://honhaarebikes.vercel.app/e-bike-scheme-phase-3/`
  );

  return (
    <Card className="border-2 border-gov-primary/20 shadow-md overflow-hidden">
      <CardHeader className="bg-gov-primary text-white">
        <div className="flex items-center gap-2.5">
          <Calculator className="h-6 w-6 text-gov-gold shrink-0" />
          <div>
            <CardTitle className="text-white text-xl">
              E-Bike Monthly Installment &amp; Subsidy Calculator
            </CardTitle>
            <p className="text-xs text-white/85 mt-1">
              Bike category, student quota aur installment duration select kar ke apni exact monthly qist aur government subsidy check karein.
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
              1. Select Bike Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setBikeType("electric")}
                className={`rounded-md border px-3 py-2.5 text-xs font-semibold ${
                  bikeType === "electric"
                    ? "bg-gov-primary text-white border-gov-primary"
                    : "bg-gov-surface text-gov-text border-gov-border"
                }`}
              >
                Electric Bike
              </button>
              <button
                type="button"
                onClick={() => setBikeType("petrol")}
                className={`rounded-md border px-3 py-2.5 text-xs font-semibold ${
                  bikeType === "petrol"
                    ? "bg-gov-primary text-white border-gov-primary"
                    : "bg-gov-surface text-gov-text border-gov-border"
                }`}
              >
                Petrol Bike
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
              2. Student Quota
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setGender("female")}
                className={`rounded-md border px-3 py-2.5 text-xs font-semibold ${
                  gender === "female"
                    ? "bg-gov-primary text-white border-gov-primary"
                    : "bg-gov-surface text-gov-text border-gov-border"
                }`}
              >
                Female Quota
              </button>
              <button
                type="button"
                onClick={() => setGender("male")}
                className={`rounded-md border px-3 py-2.5 text-xs font-semibold ${
                  gender === "male"
                    ? "bg-gov-primary text-white border-gov-primary"
                    : "bg-gov-surface text-gov-text border-gov-border"
                }`}
              >
                Male Quota
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
              3. Installment Plan
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMonths(36)}
                className={`rounded-md border px-3 py-2.5 text-xs font-semibold ${
                  months === 36
                    ? "bg-gov-primary text-white border-gov-primary"
                    : "bg-gov-surface text-gov-text border-gov-border"
                }`}
              >
                36 Months
              </button>
              <button
                type="button"
                onClick={() => setMonths(24)}
                className={`rounded-md border px-3 py-2.5 text-xs font-semibold ${
                  months === 24
                    ? "bg-gov-primary text-white border-gov-primary"
                    : "bg-gov-surface text-gov-text border-gov-border"
                }`}
              >
                24 Months
              </button>
            </div>
          </div>
        </div>

        {/* Summary Output */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl bg-gov-surface p-4 border border-gov-border">
          <div>
            <p className="text-[11px] font-semibold uppercase text-gray-500">
              Monthly Qist
            </p>
            <p className="font-heading text-2xl font-extrabold text-gov-primary">
              Rs {monthlyInstallment.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase text-gray-500">
              Down Payment
            </p>
            <p className="font-heading text-xl font-bold text-black">
              Rs 0 <span className="text-xs font-normal text-green-700">(Subsidized)</span>
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase text-gray-500">
              Govt Subsidy
            </p>
            <p className="font-heading text-xl font-bold text-green-700">
              Rs {subsidy.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase text-gray-500">
              Markup / Interest
            </p>
            <p className="font-heading text-xl font-bold text-black">
              0% <span className="text-xs font-normal text-gray-500">(Interest-Free)</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 text-xs text-gray-700 font-medium">
            <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
            <span>
              <Bike className="inline h-3.5 w-3.5 mr-1 text-gov-primary" />
              {quotaText} · Est. Financed Amount: Rs {basePrincipal.toLocaleString()}
            </span>
          </div>
          <Button asChild size="sm" className="bg-[#25D366] hover:bg-[#1ebd59] text-white shrink-0">
            <a
              href={`https://wa.me/?text=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Share2 className="h-4 w-4" />
              Share Plan on WhatsApp
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
