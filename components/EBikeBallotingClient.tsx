"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ExternalLink,
  ShieldCheck,
  Hourglass,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type PreviewTab = "waiting" | "selected" | "pending";

export function EBikeBallotingClient() {
  const [tab, setTab] = useState<PreviewTab>("waiting");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-gray-500">
        <Link href="/" className="hover:text-gov-primary">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/e-bike-scheme-phase-3" className="hover:text-gov-primary">E-Bike Scheme</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-gov-primary">Balloting Result 2026</span>
      </nav>

      {/* Hero Banner Card */}
      <div className="relative overflow-hidden rounded-2xl border border-gov-border bg-gov-primary text-white shadow-lg">
        <div className="relative h-48 sm:h-60 w-full">
          <Image
            src="/images/ebike-delivery-challan.jpg"
            alt="CM Punjab E-Bike Balloting Result 2026"
            fill
            className="object-cover opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gov-primary via-gov-primary/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3">
            <Badge className="bg-gov-gold text-black font-bold">
              Official Update • December 2026
            </Badge>
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold leading-tight">
              CM Punjab E-Bike Balloting Result 2026
            </h1>
            <p dir="rtl" className="font-urdu text-base sm:text-xl text-gov-gold">
              سی ایم پنجاب ای بائیک قرعہ اندازی رزلٹ 2026: شناختی کارڈ سے اپنا سٹیٹس چیک کریں
            </p>
          </div>
        </div>
      </div>

      {/* Centered Official Action Box */}
      <Card className="border-2 border-gov-primary/20 shadow-md">
        <CardContent className="p-6 sm:p-8 text-center space-y-5">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-green-50 border border-green-200 px-4 py-1 text-xs font-semibold text-green-800">
            <ShieldCheck className="h-4 w-4 text-gov-primary" />
            100% Safe • No CNIC Collected or Stored Here
          </div>

          <h2 className="font-heading text-xl sm:text-2xl font-bold text-black">
            Check Your Selection or Waiting List Status
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-gov-text">
            Out of <strong>328,000</strong> completed applications, <strong>100,000 E-Bikes</strong> (55% female, 45% male) were balloted on Dec 9, 2026. Enter your <strong>13-digit CNIC</strong> and <strong>4-digit Captcha</strong> directly on the official Government of Punjab portal to view your status.
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-left max-w-2xl mx-auto">
            <div className="rounded-xl border border-gov-border bg-gov-surface/60 p-3.5 text-xs">
              <span className="font-bold text-gov-primary block">Step 1</span>
              Click the official portal button below to open <strong>bikes.punjab.gov.pk/ballot-result</strong>.
            </div>
            <div className="rounded-xl border border-gov-border bg-gov-surface/60 p-3.5 text-xs">
              <span className="font-bold text-gov-primary block">Step 2</span>
              Open <strong>Balloting Result</strong> and enter your 13-digit CNIC + 4-digit Captcha.
            </div>
            <div className="rounded-xl border border-gov-border bg-gov-surface/60 p-3.5 text-xs">
              <span className="font-bold text-gov-primary block">Step 3</span>
              Compare your result with the Sample Preview below to know your exact next step.
            </div>
          </div>

          <div className="pt-2">
            <Button asChild size="lg" className="text-base px-8 py-6 shadow-md">
              <a
                href="https://bikes.punjab.gov.pk/ballot-result"
                target="_blank"
                rel="noopener noreferrer"
              >
                Check Result on Official Portal (bikes.punjab.gov.pk)
                <ExternalLink className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Sample Result Preview (Example UI) */}
      <Card className="border border-gov-border shadow-sm overflow-hidden">
        <CardHeader className="bg-gov-surface/70 border-b border-gov-border">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-lg sm:text-xl text-black">
                Sample Result Preview (What You Will See on Official Portal)
              </CardTitle>
              <p className="text-xs text-gray-600 mt-0.5">
                Example data (A.B.C) shown below for guidance — click a status tab to understand what it means:
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setTab("waiting")}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                  tab === "waiting" ? "bg-amber-600 text-white" : "bg-white border border-gov-border text-gray-700"
                }`}
              >
                In Waiting List
              </button>
              <button
                type="button"
                onClick={() => setTab("selected")}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                  tab === "selected" ? "bg-gov-primary text-white" : "bg-white border border-gov-border text-gray-700"
                }`}
              >
                Selected
              </button>
              <button
                type="button"
                onClick={() => setTab("pending")}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                  tab === "pending" ? "bg-blue-700 text-white" : "bg-white border border-gov-border text-gray-700"
                }`}
              >
                Bank Pending
              </button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <div
            className={`mx-auto max-w-md rounded-2xl border p-5 space-y-4 ${
              tab === "waiting"
                ? "bg-amber-50 border-amber-200"
                : tab === "selected"
                ? "bg-green-50 border-green-200"
                : "bg-blue-50 border-blue-200"
            }`}
          >
            <div className="flex items-center gap-3">
              {tab === "waiting" && <Hourglass className="h-8 w-8 text-amber-600 shrink-0" />}
              {tab === "selected" && <CheckCircle2 className="h-8 w-8 text-gov-primary shrink-0" />}
              {tab === "pending" && <AlertCircle className="h-8 w-8 text-blue-700 shrink-0" />}
              <div>
                <p className="font-bold text-base text-black">
                  {tab === "waiting" && "In Waiting List (Sample Preview)"}
                  {tab === "selected" && "Selected / Balloted (Sample Preview)"}
                  {tab === "pending" && "Bank Status: Pending (Sample Preview)"}
                </p>
                <p className="text-xs text-gray-600">
                  {tab === "waiting" && "Your application is on the official reserve waiting list."}
                  {tab === "selected" && "Your application passed balloting. Proceed to BOP verification."}
                  {tab === "pending" && "Bank of Punjab is verifying guarantor SIM & e-CIB."}
                </p>
              </div>
            </div>

            <div className="divide-y divide-black/10 text-sm">
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Applicant Name</span>
                <span className="font-semibold text-black">A. B. C. (Example)</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Father Name</span>
                <span className="font-semibold text-black">X. Y. Z. (Example)</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">CNIC</span>
                <span className="font-semibold text-black">38403-XXXXXXX-X</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Division / District</span>
                <span className="font-semibold text-black">Sargodha / Punjab</span>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-gov-border bg-gov-surface/50 p-4 text-sm text-gov-text space-y-2">
            {tab === "waiting" && (
              <>
                <p className="font-bold text-black">What does &quot;In Waiting List&quot; mean?</p>
                <p>
                  It means you are <strong>not rejected</strong>. Whenever initially selected applicants fail Bank of Punjab (BOP) guarantor/e-CIB checks, lack a valid learner/driving license, or miss biometric deadlines, seats open up and waiting list candidates are upgraded district-wise.
                </p>
              </>
            )}
            {tab === "selected" && (
              <>
                <p className="font-bold text-black">What to do if you are Selected?</p>
                <p>
                  Watch for SMS from Bank of Punjab (or check <strong>dpl.bop.com.pk</strong>), complete guarantor &amp; biometric verification with original CNICs and bonafide certificate, and collect your delivery slip from December 15, 2026 onwards.
                </p>
              </>
            )}
            {tab === "pending" && (
              <>
                <p className="font-bold text-black">How to clear &quot;Bank Status: Pending&quot;?</p>
                <p>
                  Ensure your guarantor&apos;s mobile SIM is registered on their own CNIC, e-CIB history is clean, and keep a 6-month bank statement / income proof (PKR 40,000+) ready.
                </p>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Helpful Next Guides */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link
          href="/blog/cm-punjab-ebike-bank-status-pending-bop-solution-2026/"
          className="rounded-xl border border-gov-border p-4 hover:border-gov-primary transition-colors flex items-center justify-between gap-3"
        >
          <div>
            <p className="font-bold text-black text-sm">Bank Status Pending in BOP? Clearance Guide</p>
            <p className="text-xs text-gray-600">Fix guarantor SIM mismatch &amp; e-CIB delays</p>
          </div>
          <ArrowRight className="h-4 w-4 text-gov-primary shrink-0" />
        </Link>
        <Link
          href="/blog/ebike-phase-3-bop-challan-biometric-and-delivery-schedule/"
          className="rounded-xl border border-gov-border p-4 hover:border-gov-primary transition-colors flex items-center justify-between gap-3"
        >
          <div>
            <p className="font-bold text-black text-sm">BOP Challan, Biometric &amp; Dec 15 Delivery</p>
            <p className="text-xs text-gray-600">4 mandatory steps after Bank approval</p>
          </div>
          <ArrowRight className="h-4 w-4 text-gov-primary shrink-0" />
        </Link>
      </div>
    </div>
  );
}
