"use client";

import React, { useState } from "react";
import { Calculator, Copy, Check, GraduationCap, FileText } from "lucide-react";

export function StudentToolsWidget() {
  const [matricObtained, setMatricObtained] = useState("");
  const [matricTotal, setMatricTotal] = useState("1100");
  const [interObtained, setInterObtained] = useState("");
  const [interTotal, setInterTotal] = useState("1100");

  const [cgpa, setCgpa] = useState("");
  const [copied, setCopied] = useState(false);

  const mPct =
    Number(matricTotal) > 0 && Number(matricObtained) > 0
      ? (Number(matricObtained) / Number(matricTotal)) * 100
      : 0;
  const iPct =
    Number(interTotal) > 0 && Number(interObtained) > 0
      ? (Number(interObtained) / Number(interTotal)) * 100
      : 0;
  const honhaarMerit = mPct > 0 && iPct > 0 ? mPct * 0.3 + iPct * 0.7 : 0;

  const cgpaNum = Number(cgpa);
  const approxPct =
    cgpaNum > 0 && cgpaNum <= 4 ? ((cgpaNum / 4) * 100).toFixed(2) : null;

  const affidavitText = `AFFIDAVIT (On Rs. 50 / Rs. 100 E-Stamp Paper)
I, [Father/Guardian Name], S/O [Grandfather Name], CNIC No. [XXXXX-XXXXXXX-X], resident of [Full Address, District, Punjab], do hereby solemnly affirm and declare that:
1. My son/daughter [Student Name], CNIC/B-Form No. [XXXXX-XXXXXXX-X], is enrolled in [University/College Name] in [Degree Program].
2. My total monthly family income from all sources is Rs. [Amount] (less than Rs. 350,000 per month).
3. All academic and financial information provided for the CM Punjab Honhaar Scholarship is true and correct to the best of my knowledge.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(affidavitText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section className="rounded-xl border border-gov-border bg-white p-6 space-y-6 shadow-sm">
      <div className="space-y-1">
        <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-3 py-0.5 text-xs font-semibold text-amber-800">
          Unofficial Student Utilities · Zero Data Stored
        </span>
        <h2 className="font-heading text-xl font-bold text-black">
          Honhaar Merit, CGPA &amp; E-Stamp Affidavit Tools
        </h2>
        <p className="text-sm text-gray-600">
          All calculations run locally in your browser. No CNICs or personal
          marks are collected or stored.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Honhaar 30/70 Merit Calculator */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 space-y-3">
          <div className="flex items-center gap-2 font-semibold text-gov-primary">
            <Calculator className="h-4 w-4" />
            <span>Honhaar Merit Estimator (30% Matric + 70% Inter)</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <input
              type="number"
              placeholder="Matric Obtained"
              value={matricObtained}
              onChange={(e) => setMatricObtained(e.target.value)}
              className="rounded border border-gray-300 bg-white px-2.5 py-1.5"
            />
            <input
              type="number"
              placeholder="Matric Total (1100)"
              value={matricTotal}
              onChange={(e) => setMatricTotal(e.target.value)}
              className="rounded border border-gray-300 bg-white px-2.5 py-1.5"
            />
            <input
              type="number"
              placeholder="Inter Obtained"
              value={interObtained}
              onChange={(e) => setInterObtained(e.target.value)}
              className="rounded border border-gray-300 bg-white px-2.5 py-1.5"
            />
            <input
              type="number"
              placeholder="Inter Total (1100)"
              value={interTotal}
              onChange={(e) => setInterTotal(e.target.value)}
              className="rounded border border-gray-300 bg-white px-2.5 py-1.5"
            />
          </div>
          {honhaarMerit > 0 && (
            <div className="rounded bg-green-50 border border-green-200 px-3 py-2 text-sm font-semibold text-green-900">
              Estimated Aggregate: {honhaarMerit.toFixed(2)}%
            </div>
          )}
        </div>

        {/* 2. CGPA to Percentage Estimator */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 space-y-3">
          <div className="flex items-center gap-2 font-semibold text-gov-primary">
            <GraduationCap className="h-4 w-4" />
            <span>CGPA to Percentage Estimator (4.0 Scale)</span>
          </div>
          <input
            type="number"
            step="0.01"
            min="0"
            max="4"
            placeholder="Enter CGPA (e.g. 3.45)"
            value={cgpa}
            onChange={(e) => setCgpa(e.target.value)}
            className="w-full rounded border border-gray-300 bg-white px-2.5 py-1.5 text-sm"
          />
          {approxPct && (
            <div className="rounded bg-blue-50 border border-blue-200 px-3 py-2 text-sm font-semibold text-blue-900">
              Linear Estimate: ~{approxPct}%
            </div>
          )}
          <p className="text-xs text-gray-500">
            Note: HEC/university CGPA-to-percentage conversion tables vary by
            institution; verify with your university focal person.
          </p>
        </div>
      </div>

      {/* 3. Copyable E-Stamp Affidavit */}
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-gov-primary text-sm">
            <FileText className="h-4 w-4" />
            <span>Honhaar Income Affidavit Sample (Rs. 50 / 100 E-Stamp)</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded bg-gov-primary px-3 py-1 text-xs font-medium text-white hover:opacity-90"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy Text"}
          </button>
        </div>
        <pre className="whitespace-pre-wrap rounded border border-gray-200 bg-white p-3 text-xs text-gray-700 font-sans">
          {affidavitText}
        </pre>
      </div>
    </section>
  );
}
