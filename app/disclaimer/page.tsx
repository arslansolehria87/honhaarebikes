import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldAlert } from "lucide-react";
import { SITE_CONFIG } from "@/data/schemes";

export const metadata: Metadata = {
  title: "Disclaimer - HonhaarBikeUpdate",
  description:
    "Official Disclaimer: HonhaarBikeUpdate.com is an independent informational blog and is NOT affiliated with the Government of Punjab or Government of Pakistan.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-6 text-base leading-[1.7] text-gov-text">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm text-gray-500"
      >
        <Link href="/" className="hover:text-gov-primary">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-gov-primary">Disclaimer</span>
      </nav>

      <h1 className="font-heading text-[28px] md:text-[36px] font-bold text-black">
        Disclaimer
      </h1>

      <div className="rounded-lg border-2 border-gov-alert/30 bg-red-50 p-5 flex items-start gap-3">
        <ShieldAlert className="h-6 w-6 text-gov-alert shrink-0 mt-0.5" />
        <p className="font-semibold text-black">
          Important Notice: {SITE_CONFIG.domain} is NOT a government website. We
          are not affiliated, associated, authorized, or endorsed by the
          Government of Punjab, Government of Pakistan, PHEC, or any ministry.
        </p>
      </div>

      <p>
        All information published on <strong>{SITE_CONFIG.domain}</strong> is
        provided in good faith and for general informational and educational
        purposes only. Our goal is to help students and citizens understand
        eligibility criteria, required documents, and official application
        procedures.
      </p>

      <h2 className="font-heading text-2xl font-bold text-black pt-2">
        Official Sources Only
      </h2>
      <p>
        For final deadlines, merit lists, and official application submissions,
        always refer to the respective official government portals:
      </p>
      <ul className="list-disc pl-6 space-y-1.5">
        <li>Honhaar Scholarship: honhaarscholarship.punjabhec.gov.pk</li>
        <li>CM Punjab E-Bike Scheme: bikes.punjab.gov.pk</li>
        <li>Apni Chhat Apna Ghar: acag.punjab.gov.pk</li>
        <li>PM Laptop Scheme: laptop.pmyp.gov.pk</li>
      </ul>
    </div>
  );
}
