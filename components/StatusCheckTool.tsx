"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
  SearchCheck,
  FileCheck2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type SchemeKey = "ebike" | "honhaar" | "acag" | "bisp";

const SCHEME_PORTALS: Record<
  SchemeKey,
  {
    label: string;
    portalName: string;
    portalUrl: string;
    steps: string[];
    docs: string[];
  }
> = {
  ebike: {
    label: "CM E-Bike Phase 3",
    portalName: "bikes.punjab.gov.pk",
    portalUrl: "https://bikes.punjab.gov.pk/",
    steps: [
      "Official portal bikes.punjab.gov.pk open karein.",
      "Apne registered account se Login karein ya 'Check Application Status' par jayein.",
      "Apna 13-digit CNIC aur tracking code official govt portal par enter karein.",
    ],
    docs: ["Punjab Domicile", "Valid CNIC / Student ID", "Learner / Driving License"],
  },
  honhaar: {
    label: "Honhaar Scholarship 2026",
    portalName: "honhaarscholarship.punjabhec.gov.pk",
    portalUrl: "https://honhaarscholarship.punjabhec.gov.pk/",
    steps: [
      "Official PHEC portal honhaarscholarship.punjabhec.gov.pk open karein.",
      "Apne CNIC aur password se Student Dashboard login karein.",
      "Application Status tab me verification aur merit list update check karein.",
    ],
    docs: ["Punjab Domicile", "University Enrollment / Fee Challan", "Family Income Affidavit"],
  },
  acag: {
    label: "Apni Chhat Apna Ghar",
    portalName: "acag.punjab.gov.pk",
    portalUrl: "https://acag.punjab.gov.pk/",
    steps: [
      "Official portal acag.punjab.gov.pk open karein.",
      "Registered CNIC aur password ke sath Citizen Portal par login karein.",
      "Dashboard par apni application aur PMT score verification status dekhein.",
    ],
    docs: ["Valid CNIC", "Land Ownership (5 Marla Urban / 10 Marla Rural)", "Punjab Domicile"],
  },
  bisp: {
    label: "BISP 8171",
    portalName: "8171.bisp.gov.pk",
    portalUrl: "https://8171.bisp.gov.pk/",
    steps: [
      "Official BISP web portal 8171.bisp.gov.pk open karein (ya apna CNIC 8171 par SMS karein).",
      "Portal par apna 13-digit CNIC aur image captcha code enter karein.",
      "Screen par apni ahiliyat (eligibility) aur qist ki tafseel check karein.",
    ],
    docs: ["Original CNIC", "Registered Mobile SIM", "NSER Dynamic Survey Slip"],
  },
};

export function StatusCheckTool() {
  const [scheme, setScheme] = useState<SchemeKey>("ebike");
  const [hasCnic, setHasCnic] = useState(true);
  const [hasDomicile, setHasDomicile] = useState(true);

  const current = SCHEME_PORTALS[scheme];
  const isReady = hasCnic && hasDomicile;

  return (
    <section
      id="status-check"
      className="mx-auto max-w-3xl"
      aria-labelledby="status-check-heading"
    >
      <Card className="border-2 border-gov-primary/20 shadow-md">
        <CardHeader className="bg-gov-primary text-white rounded-t-lg">
          <div className="flex items-center gap-2.5">
            <SearchCheck className="h-6 w-6 text-gov-gold shrink-0" />
            <CardTitle
              id="status-check-heading"
              className="text-white text-xl md:text-2xl"
            >
              Official Status Check &amp; Portal Navigator
            </CardTitle>
          </div>
          <p className="text-sm text-white/85 pt-1">
            Apni scheme select karein, zaroori documents check karein, aur seedha
            official Government portal par apna status verify karein.
          </p>
        </CardHeader>

        <CardContent className="p-6 space-y-5">
          {/* Scheme Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(Object.keys(SCHEME_PORTALS) as SchemeKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setScheme(key)}
                className={`rounded-md border px-3 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                  scheme === key
                    ? "border-gov-primary bg-gov-primary text-white"
                    : "border-gov-border bg-gov-surface text-gov-text hover:bg-gray-200"
                }`}
              >
                {SCHEME_PORTALS[key].label}
              </button>
            ))}
          </div>

          {/* Pre-Check Checklist */}
          <div className="rounded-lg border border-gov-border bg-gov-surface/60 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-black">
              <FileCheck2 className="h-4 w-4 text-gov-primary" />
              <span>Required Documents Before Checking Status:</span>
            </div>
            <ul className="grid sm:grid-cols-3 gap-2 text-xs text-gov-text">
              {current.docs.map((doc) => (
                <li
                  key={doc}
                  className="flex items-center gap-1.5 rounded bg-white px-2.5 py-2 border border-gov-border"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-gov-success shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4 pt-1 text-xs font-medium text-gov-text">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasCnic}
                  onChange={(e) => setHasCnic(e.target.checked)}
                  className="accent-gov-primary h-4 w-4"
                />
                Mere paas apna Original CNIC mojood hai
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasDomicile}
                  onChange={(e) => setHasDomicile(e.target.checked)}
                  className="accent-gov-primary h-4 w-4"
                />
                Main official portal par khud check karna chahta hoon
              </label>
            </div>
          </div>

          {/* Step by Step Instructions */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-black">
              {current.label} — Status Check Karne Ka Tariqa:
            </h3>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm text-gov-text">
              {current.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          {/* Safe Official Redirect CTA */}
          <div className="rounded-lg border border-gov-success/30 bg-green-50 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="text-sm text-gov-text">
              <p className="font-semibold text-gov-success">
                {isReady
                  ? "Ready to Check Live Status"
                  : "Tick above checklist to proceed"}
              </p>
              <p className="text-xs text-gray-600">
                Official Portal: {current.portalName}
              </p>
            </div>
            <Button asChild size="sm" disabled={!isReady}>
              <a
                href={current.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Official Portal
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="flex items-start gap-2 rounded-md bg-gov-surface p-3 text-xs text-gov-text">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gov-primary" />
            <p>
              <strong>Security Notice:</strong> Hum apni website par kisi bhi
              user ka CNIC, phone number ya password enter ya store nahi
              karwate. Apni maloomat hamesha sirf official{" "}
              <a
                href={current.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gov-primary underline"
              >
                {current.portalName}
              </a>{" "}
              par hi darj karein.
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
