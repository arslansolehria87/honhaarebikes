import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { StatusCheckTool } from "@/components/StatusCheckTool";

export const metadata: Metadata = {
  title: "E-Bike & Honhaar Status Check by CNIC Guide - HonhaarBikeUpdate",
  description:
    "Step-by-step guide for CM Punjab E-Bike Phase 3 and Honhaar Scholarship 2026 status check by CNIC on official government portals.",
  alternates: {
    canonical: "/status-check",
  },
};

export default function StatusCheckPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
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
    </div>
  );
}
