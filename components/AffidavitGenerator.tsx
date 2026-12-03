"use client";

import React, { useState } from "react";
import { FileText, Copy, Printer, CheckCircle2, Share2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

export function AffidavitGenerator() {
  const { toast } = useToast();
  const [studentName, setStudentName] = useState("Muhammad Ali");
  const [fatherName, setFatherName] = useState("Tariq Mahmood");
  const [university, setUniversity] = useState("University of Sargodha");
  const [degree, setDegree] = useState("BS Computer Science");
  const [monthlyIncome, setMonthlyIncome] = useState("85,000");
  const [occupation, setOccupation] = useState("Private Business / Agriculture");
  const [city, setCity] = useState("Sargodha");

  const draftText = `AFFIDAVIT / INCOME DECLARATION (ON RS. 50 / RS. 100 E-STAMP PAPER)

I, ${fatherName || "[Father / Guardian Name]"}, S/O or D/O ________________________, resident of ${city || "[City]"}, Punjab, Pakistan, holding CNIC No. [_____-_______-_], do hereby solemnly affirm and declare as under:

1. That my son/daughter, ${studentName || "[Student Full Name]"}, is a regular student of ${degree || "[Degree Program]"} at ${university || "[University Name]"}.
2. That my occupation is ${occupation || "[Occupation]"} and my total monthly family income from all sources is PKR ${monthlyIncome || "[Amount]"}/- per month (which is below the PKR 350,000/- monthly limit for the CM Punjab Honhaar Scholarship).
3. That my son/daughter is not availing any other overlapping full-tuition government scholarship at the same time.
4. That all academic and financial information provided for the Honhaar Undergraduate Scholarship Program 2026 is true and correct to the best of my knowledge and belief.

DEPONENT (Father / Guardian)
Signature: _______________________
Date: ___________________________
Verified & Attested by Oath Commissioner`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draftText);
      toast({
        title: "Affidavit Draft Copied!",
        description: "Ab isko E-Stamp paper par print karwayein aur Oath Commissioner se attest karwayein.",
      });
    } catch {
      toast({
        title: "Copy Failed",
        description: "Please select and copy the text manually.",
      });
    }
  };

  const handlePrint = () => {
    const win = window.open("", "_blank", "width=800,height=700");
    if (!win) return;
    win.document.write(`
      <html>
        <head><title>Honhaar Income Affidavit Draft</title></head>
        <body style="font-family: 'Times New Roman', serif; padding: 40px; line-height: 1.7; white-space: pre-wrap; font-size: 15px;">
${draftText}
        </body>
      </html>
    `);
    win.document.close();
    win.print();
  };

  const shareText = encodeURIComponent(
    `Honhaar Scholarship 2026 ka Rs. 50/100 E-Stamp Income Affidavit 1 click me yahan se tayyar karein: https://www.honhaarebikes.com/honhaar-scholarship-2026/`
  );

  return (
    <Card className="border-2 border-gov-primary/20 shadow-md overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-[#01411C] to-[#0b5f3e] text-white">
        <div className="flex items-center gap-2.5">
          <FileText className="h-6 w-6 text-gov-gold shrink-0" />
          <div>
            <CardTitle className="text-white text-xl">
              1-Click E-Stamp Income Affidavit Draft Generator
            </CardTitle>
            <p className="text-xs text-white/85 mt-1">
              Kachehri ya stamp vendor ke paas jane se pehle apna exact Rs. 50 / Rs. 100 E-Stamp Affidavit draft tayyar karein (100% Privacy-Safe — CNIC stamp paper par khud likhein).
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Student Name
            </label>
            <Input value={studentName} onChange={(e) => setStudentName(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Father / Guardian Name
            </label>
            <Input value={fatherName} onChange={(e) => setFatherName(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              University Name
            </label>
            <Input value={university} onChange={(e) => setUniversity(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Degree Program
            </label>
            <Input value={degree} onChange={(e) => setDegree(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Monthly Income (PKR)
            </label>
            <Input value={monthlyIncome} onChange={(e) => setMonthlyIncome(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Guardian Occupation &amp; City
            </label>
            <div className="grid grid-cols-2 gap-2">
              <Input value={occupation} onChange={(e) => setOccupation(e.target.value)} placeholder="Occupation" />
              <Input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
            </div>
          </div>
        </div>

        <pre className="whitespace-pre-wrap rounded-xl border border-gov-border bg-gov-surface/70 p-4 text-xs sm:text-sm font-mono text-gray-800 leading-relaxed max-h-72 overflow-y-auto">
          {draftText}
        </pre>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2.5">
            <Button type="button" onClick={handleCopy} size="sm">
              <Copy className="h-4 w-4" />
              Copy Affidavit Text
            </Button>
            <Button type="button" onClick={handlePrint} variant="outline" size="sm">
              <Printer className="h-4 w-4" />
              Print Draft
            </Button>
          </div>
          <Button asChild size="sm" className="bg-[#25D366] hover:bg-[#1ebd59] text-white">
            <a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noopener noreferrer">
              <Share2 className="h-4 w-4" />
              Share Tool on WhatsApp
            </a>
          </Button>
        </div>

        <p className="text-[11px] text-gray-500 flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-green-600 shrink-0" />
          Tip: E-Stamp portal se Rs. 50/100 ka E-Stamp nikalwa kar yeh wording print karwayein aur Oath Commissioner se stamp lagwayein.
        </p>
      </CardContent>
    </Card>
  );
}
