"use client";

import React, { useState } from "react";
import { ShieldCheck, AlertTriangle, CheckCircle2, Share2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const CHECK_ITEMS = [
  {
    id: "sim",
    label: "Guarantor ka Mobile Number / SIM unke apne CNIC par registered hai?",
    fix: "Agar SIM kisi aur ke naam par hai to BOP verification fail ho sakti hai. Guarantor ke naam wali SIM update karwayein.",
  },
  {
    id: "license",
    label: "Aapka Driving License / Learner Permit / Juvenile Permit valid (non-expired) hai?",
    fix: "DLIMS Punjab portal ya Khidmat Markaz se valid Learner Permit hasil karein.",
  },
  {
    id: "income",
    label: "Guarantor ki monthly income kam az kam Rs. 40,000+ aur verifiable hai?",
    fix: "Bank of Punjab (BOP) Rs. 40,000 minimum income aur salary slip / bank statement check karta hai.",
  },
  {
    id: "bank_stmt",
    label: "Guarantor ki latest 6-month Bank Statement aur CNIC scan clear hain?",
    fix: "Blurry scans ya incomplete statement se Bank Status Pending/Rejected ho jata hai.",
  },
  {
    id: "bonafide",
    label: "Aapka University / College Bonafide record portal par verified hai?",
    fix: "Apne university focal person / student affairs office se bonafide verification confirm karwayein.",
  },
];

export function RejectionShield() {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    sim: true,
    license: true,
    income: true,
    bank_stmt: false,
    bonafide: true,
  });

  const toggle = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  const passedCount = CHECK_ITEMS.filter((item) => checked[item.id]).length;
  const total = CHECK_ITEMS.length;
  const scorePct = Math.round((passedCount / total) * 100);
  const isLowRisk = passedCount === total;
  const missingItems = CHECK_ITEMS.filter((item) => !checked[item.id]);

  const shareText = encodeURIComponent(
    `Apni E-Bike Phase 3 application ka Rejection Risk check karein (SIM, BOP Income, License & Bonafide Shield): https://www.honhaarebikes.com/e-bike-scheme-phase-3/`
  );

  return (
    <Card className="border-2 border-gov-primary/20 shadow-md overflow-hidden">
      <CardHeader className="bg-gov-primary text-white">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-6 w-6 text-gov-gold shrink-0" />
          <div>
            <CardTitle className="text-white text-xl">
              Application Rejection Shield (BOP &amp; Scrutiny Readiness)
            </CardTitle>
            <p className="text-xs text-white/85 mt-1">
              Check karein ke kahin aapki E-Bike application kisi choti ghalti ki wajah se Bank stage par reject to nahi hogi.
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-5">
        <div className="space-y-2.5">
          {CHECK_ITEMS.map((item) => {
            const ok = !!checked[item.id];
            return (
              <label
                key={item.id}
                className={`flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
                  ok
                    ? "border-green-200 bg-green-50/50"
                    : "border-amber-200 bg-amber-50/50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={ok}
                  onChange={() => toggle(item.id)}
                  className="mt-1 h-4 w-4 accent-gov-primary shrink-0"
                />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-black">{item.label}</p>
                  {!ok && (
                    <p className="text-xs text-amber-800">
                      <strong>Fix:</strong> {item.fix}
                    </p>
                  )}
                </div>
              </label>
            );
          })}
        </div>

        <div
          className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
            isLowRisk
              ? "border-green-300 bg-green-50 text-green-900"
              : "border-amber-300 bg-amber-50 text-amber-900"
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              {isLowRisk ? (
                <CheckCircle2 className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-600" />
              )}
              <span>
                Readiness Score: {scorePct}% ({passedCount}/{total}) —{" "}
                {isLowRisk ? "Rejection Risk: LOW" : `${missingItems.length} Action Required`}
              </span>
            </div>
            <p className="text-xs opacity-90">
              {isLowRisk
                ? "Mubarak! Aapke tamam Bank of Punjab aur Scrutiny requirements pooray hain."
                : "Upar highlight kiye gaye yellow items ko complete karein taake Bank Status jaldi Verified ho."}
            </p>
          </div>
          <Button asChild size="sm" className="bg-[#25D366] hover:bg-[#1ebd59] text-white shrink-0">
            <a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noopener noreferrer">
              <Share2 className="h-4 w-4" />
              Share Shield on WhatsApp
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
