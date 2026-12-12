import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { StatusCheckTool } from "@/components/StatusCheckTool";
import { StudentToolsWidget } from "@/components/StudentToolsWidget";

export const metadata: Metadata = {
  title: "E-Bike & Honhaar Status Check by CNIC (2026 Guide)",
  description:
    "Check CM Punjab E-Bike Phase 3 balloting and Honhaar Scholarship 2026 application status by 13-digit CNIC on official Punjab government portals.",
  alternates: {
    canonical: "/status-check/",
  },
};

export default function StatusCheckPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.honhaarebikes.com/" },
      { "@type": "ListItem", position: 2, name: "Status Check & Student Tools", item: "https://www.honhaarebikes.com/status-check/" },
    ],
  };
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm text-gray-500"
      >
        <Link href="/" className="hover:text-gov-primary">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-gov-primary">Status Check</span>
      </nav>

      <div className="text-center space-y-2">
        <h1 className="font-heading text-[28px] md:text-[36px] font-bold text-black">
          E-Bike &amp; Honhaar Scholarship Status Check Guide
        </h1>
        <p className="text-base text-gov-text max-w-2xl mx-auto">
          Verify your 13-digit CNIC format and jump directly to the official
          Government of Punjab portal to check your live application status.
        </p>
      </div>

      <StatusCheckTool />

      <StudentToolsWidget />

      <section className="rounded-xl border border-gray-200 bg-gray-50 p-6 space-y-3">
        <h2 className="font-heading text-lg font-bold text-black">
          Essential Next Steps After Checking Your Status
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <Link
            href="/e-bike-balloting-result/"
            className="rounded-lg border border-gray-200 bg-white p-3 font-medium text-gov-primary hover:border-gov-primary transition-colors"
          >
            E-Bike Balloting Result 2026 &amp; Waiting List Meaning &rarr;
          </Link>
          <Link
            href="/blog/ebike-bop-9267-sms-guarantor-biometric-physical-verification-2026/"
            className="rounded-lg border border-gray-200 bg-white p-3 font-medium text-gov-primary hover:border-gov-primary transition-colors"
          >
            BOP 9267 SMS &amp; Guarantor Biometric Verification Guide &rarr;
          </Link>
          <Link
            href="/blog/cm-punjab-ebike-bank-status-pending-bop-solution-2026/"
            className="rounded-lg border border-gray-200 bg-white p-3 font-medium text-gov-primary hover:border-gov-primary transition-colors"
          >
            Fix E-Bike Bank Status Pending in BOP &rarr;
          </Link>
          <Link
            href="/blog/honhaar-scholarship-affidavit-and-merit-formula-guide/"
            className="rounded-lg border border-gray-200 bg-white p-3 font-medium text-gov-primary hover:border-gov-primary transition-colors"
          >
            Honhaar Scholarship E-Stamp Affidavit &amp; Merit Formula &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
