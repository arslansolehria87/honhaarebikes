"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Compass, ArrowRight, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type UserRole = "uni" | "school" | "farmer" | "youth" | "family";
type IncomeBand = "low" | "mid" | "upperMid" | "high";

interface MatchedScheme {
  title: string;
  urduTag: string;
  benefit: string;
  href: string;
  badge: string;
}

const ROLES: { id: UserRole; label: string }[] = [
  { id: "uni", label: "University / BS Student" },
  { id: "school", label: "School / Matric / Inter (BISE / FBISE)" },
  { id: "farmer", label: "Kisan / Farmer (Dehat)" },
  { id: "youth", label: "Unemployed Youth / Skills / Business" },
  { id: "family", label: "Family / Housing / Rashan" },
];

const DISTRICTS = [
  "Sargodha / Bhalwal",
  "Mianwali / Khushab / Bhakkar",
  "Chakwal / Attock / Jhelum",
  "Lahore / Sheikhupura / Kasur",
  "Gujranwala / Sialkot / Gujrat",
  "Rawalpindi / Islamabad (FBISE)",
  "Faisalabad / Multan / Other Punjab",
];

const INCOMES: { id: IncomeBand; label: string }[] = [
  { id: "low", label: "Below PKR 60,000 / month" },
  { id: "mid", label: "PKR 60,000 – 150,000 / month" },
  { id: "upperMid", label: "PKR 150,000 – 350,000 / month" },
  { id: "high", label: "PKR 350,000 – 500,000 / month" },
];

function getMatchedSchemes(role: UserRole, income: IncomeBand): MatchedScheme[] {
  const results: MatchedScheme[] = [];

  if (role === "uni") {
    if (income !== "high") {
      results.push({
        title: "Honhaar Scholarship 2026",
        urduTag: "100% Tuition Fee Waiver (Public & Selected Private)",
        benefit: "Merit: 30% Matric + 70% Inter | Income under Rs 350k (Public)",
        href: "/honhaar-scholarship-2026",
        badge: "Education",
      });
    } else {
      results.push({
        title: "Honhaar Scholarship (Private / Federal Quota)",
        urduTag: "Private & Federal Universities up to Rs 500k Income",
        benefit: "Check university focal person & E-Stamp affidavit guide",
        href: "/blog/honhaar-scholarship-merit-list-and-scrutiny-objection-fix",
        badge: "Education",
      });
    }
    results.push({
      title: "CM Punjab E-Bike Scheme Phase 3",
      urduTag: "0% Interest Electric Scooty / Petrol Bike",
      benefit: "Rs 3,028/mo installment | Valid Learner/Driving License required",
      href: "/e-bike-scheme-phase-3",
      badge: "Transport",
    });
    results.push({
      title: "PM Youth Laptop Scheme 2026",
      urduTag: "Free Core i7 Laptop on University Merit",
      benefit: "CGPA >= 2.80 (70%+ marks) in HEC recognized universities",
      href: "/pm-laptop-scheme",
      badge: "Laptop",
    });
  }

  if (role === "school") {
    results.push({
      title: "Punjab Boards & Universities Merit Directory",
      urduTag: "BISE Sargodha, Lahore, Rawalpindi, Gujranwala & FBISE",
      benefit: "Prepare 30% Matric + 70% Inter score for Honhaar & Laptop",
      href: "/blog/punjab-boards-universities-honhaar-laptop-merit-directory-2026",
      badge: "Boards Guide",
    });
    results.push({
      title: "Hunarmand Naujawan / TEVTA Free Courses",
      urduTag: "Free IT, Solar, Electrician & E-Commerce Courses",
      benefit: "Open for Matric / Inter pass youth with monthly stipend",
      href: "/blog/punjab-hunarmand-naujawan-tevta-psdf-free-courses-2026",
      badge: "Skills",
    });
  }

  if (role === "farmer") {
    results.push({
      title: "CM Punjab Kisan Card & Green Tractor Scheme",
      urduTag: "Rs 150,000 Interest-Free Crop Input Loan & Tractor Subsidy",
      benefit: "For farmers with 1 to 12.5 acres land (PLRA / Zarai Pass)",
      href: "/kisan-tractor-scheme",
      badge: "Agriculture",
    });
    if (income === "low" || income === "mid") {
      results.push({
        title: "Apni Chhat Apna Ghar Housing Loan",
        urduTag: "Rs 15 Lakh 0% Interest Home Construction Loan",
        benefit: "Up to 10 Marla rural plot owners in Punjab (PMT < 60)",
        href: "/apni-chhat-apna-ghar",
        badge: "Housing",
      });
    }
  }

  if (role === "youth") {
    results.push({
      title: "CM Punjab Asaan Karobar Interest-Free Loan 2026",
      urduTag: "0% Markup Business Loan (Rs 1 Lakh to Rs 10 Lakh+)",
      benefit: "Age 21–57 | Punjab domicile & CNIC business plan",
      href: "/blog/cm-punjab-asaan-karobar-interest-free-loan-2026-guide",
      badge: "Business Loan",
    });
    results.push({
      title: "Hunarmand Naujawan / TEVTA & PSDF 2026",
      urduTag: "Free Technical & IT Certification + Stipend",
      benefit: "Learn web, mobile, solar, or freelancing free across Punjab",
      href: "/blog/punjab-hunarmand-naujawan-tevta-psdf-free-courses-2026",
      badge: "Skills",
    });
  }

  if (role === "family") {
    if (income === "low" || income === "mid") {
      results.push({
        title: "Punjab Rashan Card & BISP 8171 (PSER)",
        urduTag: "Monthly Rashan Subsidy & Rs 13,500 Kafalat",
        benefit: "Register via PSER survey & check CNIC on 8171 portal",
        href: "/bisp-8171",
        badge: "Welfare",
      });
    }
    results.push({
      title: "Apni Chhat Apna Ghar Programme",
      urduTag: "Rs 15 Lakh Interest-Free Ghar Loan",
      benefit: "5 Marla urban / 10 Marla rural plot | Rs 14,000/mo installment",
      href: "/apni-chhat-apna-ghar",
      badge: "Housing",
    });
    results.push({
      title: "CM Punjab Asaan Karobar Loan 2026",
      urduTag: "Small Shop / Home Business 0% Interest Loan",
      benefit: "Easy 3-year installments via Bank of Punjab / PSIC",
      href: "/blog/cm-punjab-asaan-karobar-interest-free-loan-2026-guide",
      badge: "Loan",
    });
  }

  return results;
}

export function SchemeEligibilityFinder() {
  const [role, setRole] = useState<UserRole>("uni");
  const [district, setDistrict] = useState<string>(DISTRICTS[0]);
  const [income, setIncome] = useState<IncomeBand>("low");

  const matches = getMatchedSchemes(role, income);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <Card className="border-2 border-gov-primary/15 shadow-sm overflow-hidden">
        <CardHeader className="bg-gov-primary text-white pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass className="h-6 w-6 text-gov-gold" />
              <CardTitle className="text-xl sm:text-2xl text-white">
                Punjab &amp; Federal Scheme Eligibility Finder (2026)
              </CardTitle>
            </div>
            <Badge className="bg-gov-gold text-black font-bold">
              Instant Free Tool
            </Badge>
          </div>
          <p className="text-sm text-white/90 mt-1">
            Apni category, district/board, aur monthly income select karein — 2 second mein dekhein aap kin sarkari schemes ke liye eligible hain.
          </p>
        </CardHeader>

        <CardContent className="p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-gray-600">
                1. Aap Kaun Hain?
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full rounded-md border border-gov-border bg-white px-3 py-2.5 text-sm font-medium text-black focus:border-gov-primary focus:outline-none"
              >
                {ROLES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-gray-600">
                2. District / Education Board
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full rounded-md border border-gov-border bg-white px-3 py-2.5 text-sm font-medium text-black focus:border-gov-primary focus:outline-none"
              >
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-gray-600">
                3. Monthly Household Income
              </label>
              <select
                value={income}
                onChange={(e) => setIncome(e.target.value as IncomeBand)}
                className="w-full rounded-md border border-gov-border bg-white px-3 py-2.5 text-sm font-medium text-black focus:border-gov-primary focus:outline-none"
              >
                {INCOMES.map((inc) => (
                  <option key={inc.id} value={inc.id}>
                    {inc.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading text-base font-bold text-black flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gov-primary" />
                Best Matching Schemes for {district}:
              </h3>
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-gov-primary" />
                No CNIC or personal data stored
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {matches.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between rounded-xl border border-gov-border bg-gov-surface/50 p-4 hover:border-gov-primary/40 transition-colors"
                >
                  <div className="space-y-1.5">
                    <Badge variant="outline" className="text-[11px]">
                      {item.badge}
                    </Badge>
                    <h4 className="font-heading text-base font-bold text-black">
                      {item.title}
                    </h4>
                    <p className="text-xs font-semibold text-gov-primary">
                      {item.urduTag}
                    </p>
                    <p className="text-xs text-gray-600">{item.benefit}</p>
                  </div>
                  <Button asChild size="sm" className="mt-4 w-full">
                    <Link href={item.href}>
                      Full Guide &amp; Official Portal <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
