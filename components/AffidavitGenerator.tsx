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
  const [address, setAddress] = useState("House No. 12, Street 4, Sargodha, Punjab");
  const [sector, setSector] = useState<"public" | "private">("public");
  const [stampValue, setStampValue] = useState<"50" | "100">("100");

  const incomeLimitText =
    sector === "public"
      ? "PKR 350,000 (Pakistani Rupees Three Hundred and Fifty Thousand)"
      : "PKR 500,000 (Pakistani Rupees Five Hundred Thousand)";

  const sectorLabel =
    sector === "public"
      ? "Public Sector Universities / HED Colleges / Medical & Dental Colleges"
      : "Federal / Private Sector Higher Education Institutions (HEIs)";

  const draftText = `AFFIDAVIT / UNDERTAKING
(To be executed on Non-Judicial Punjab E-Stamp Paper of Rs. ${stampValue}/-)

E-Stamp ID: [PB-XXXX-XXXXXXXX]   |   Date: [DD/MM/YYYY]   |   Amount: PKR ${stampValue}/-

To Whom It May Concern:

I, ${studentName || "[Applicant Full Name]"}, son/daughter of ${fatherName || "[Father's Name]"}, holding CNIC / B-Form Number: [_____-_______-_], student of ${university || "[University / College Name]"}, resident of ${address || "[Complete Residential Address]"}, do hereby solemnly affirm and declare as follows:

1. I hereby declare that all the information provided in my application for the Honhaar Undergraduate Scholarship Program is true, accurate, and complete to the best of my knowledge and belief.

2. I confirm that my monthly family income from all sources does not exceed ${incomeLimitText} (applicable for ${sectorLabel}).

I make this affidavit in good faith and understand that any false information or misrepresentation may lead to disqualification from the Honhaar Undergraduate Scholarship Program and subsequent legal action.


DEPONENT:
Signature: ______________________
Name: ${studentName || "[Applicant Full Name]"}
CNIC / B-Form No: [_____-_______-_]


WITNESS 1:                                  WITNESS 2:
Signature: ______________________           Signature: ______________________
Name: ___________________________           Name: ___________________________
CNIC No: ________________________           CNIC No: ________________________
Address: ________________________           Address: ________________________

Attested by: Oath Commissioner / Notary Public`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draftText);
      toast({
        title: "Official PHEC Affidavit Copied!",
        description: `Rs. ${stampValue}/- E-Stamp paper par print karwayein aur Oath Commissioner se attest karwayein.`,
      });
    } catch {
      toast({
        title: "Copy Failed",
        description: "Please select and copy the text manually.",
      });
    }
  };

  const handlePrint = () => {
    const win = window.open("", "_blank", "width=850,height=750");
    if (!win) return;
    win.document.write(`
      <html>
        <head><title>Honhaar Scholarship Official E-Stamp Affidavit</title></head>
        <body style="font-family: 'Times New Roman', serif; padding: 36px; line-height: 1.65; white-space: pre-wrap; font-size: 14.5px;">
${draftText}
        </body>
      </html>
    `);
    win.document.close();
    win.print();
  };

  const shareText = encodeURIComponent(
    `Honhaar Scholarship 2026 ka Official PHEC E-Stamp Affidavit Draft 1 click me yahan se tayyar karein: https://www.honhaarebikes.com/honhaar-scholarship-2026/`
  );

  return (
    <Card className="border-2 border-gov-primary/20 shadow-md overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-[#01411C] to-[#0b5f3e] text-white">
        <div className="flex items-center gap-2.5">
          <FileText className="h-6 w-6 text-gov-gold shrink-0" />
          <div>
            <CardTitle className="text-white text-xl">
              Official Honhaar E-Stamp Affidavit Generator (PHEC Legal Format)
            </CardTitle>
            <p className="text-xs text-white/85 mt-1">
              Exact Punjab Higher Education Commission (PHEC) undertaking specimen — Public (Rs. 350,000) &amp; Private/Federal (Rs. 500,000) limits ke mutabiq.
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Applicant Full Name
            </label>
            <Input value={studentName} onChange={(e) => setStudentName(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Father&apos;s Name
            </label>
            <Input value={fatherName} onChange={(e) => setFatherName(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              University / College Name
            </label>
            <Input value={university} onChange={(e) => setUniversity(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Complete Residential Address
            </label>
            <Input value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Institution Sector &amp; E-Stamp
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSector("public")}
                className={`rounded-md border px-2 py-2 text-xs font-semibold ${
                  sector === "public"
                    ? "bg-gov-primary text-white border-gov-primary"
                    : "bg-gov-surface text-gov-text border-gov-border"
                }`}
              >
                Public (350k)
              </button>
              <button
                type="button"
                onClick={() => setSector("private")}
                className={`rounded-md border px-2 py-2 text-xs font-semibold ${
                  sector === "private"
                    ? "bg-gov-primary text-white border-gov-primary"
                    : "bg-gov-surface text-gov-text border-gov-border"
                }`}
              >
                Private (500k)
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold uppercase text-gray-600">E-Stamp Value:</span>
          {(["50", "100"] as const).map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setStampValue(val)}
              className={`rounded-full border px-3 py-1 font-semibold ${
                stampValue === val
                  ? "bg-gov-primary text-white border-gov-primary"
                  : "bg-gov-surface text-gov-text border-gov-border"
              }`}
            >
              Rs. {val}/- E-Stamp
            </button>
          ))}
        </div>

        <pre className="whitespace-pre-wrap rounded-xl border border-gov-border bg-gov-surface/70 p-4 text-xs sm:text-sm font-mono text-gray-800 leading-relaxed max-h-80 overflow-y-auto">
          {draftText}
        </pre>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2.5">
            <Button type="button" onClick={handleCopy} size="sm">
              <Copy className="h-4 w-4" />
              Copy Official Affidavit
            </Button>
            <Button type="button" onClick={handlePrint} variant="outline" size="sm">
              <Printer className="h-4 w-4" />
              Print Draft
            </Button>
          </div>
          <Button asChild size="sm" className="bg-[#25D366] hover:bg-[#1ebd59] text-white">
            <a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noopener noreferrer">
              <Share2 className="h-4 w-4" />
              Share Official Format on WhatsApp
            </a>
          </Button>
        </div>

        <p className="text-[11px] text-gray-500 flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-green-600 shrink-0" />
          Important: Punjab e-Stamping portal (Challan 32-A) se Rs. 50 ya Rs. 100 ka E-Stamp issue karwa kar yeh text print karein, 2 gawahon (Witnesses) ke sign aur Oath Commissioner ki stamp lagwa kar portal par upload karein.
        </p>
      </CardContent>
    </Card>
  );
}
