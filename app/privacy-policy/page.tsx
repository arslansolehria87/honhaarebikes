import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/schemes";

export const metadata: Metadata = {
  title: "Privacy Policy - HonhaarBikeUpdate",
  description:
    "Privacy Policy for HonhaarBikeUpdate.com explaining cookie usage, Google AdSense advertising, and our zero CNIC/password storage policy.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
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
        <span className="font-medium text-gov-primary">Privacy Policy</span>
      </nav>

      <h1 className="font-heading text-[28px] md:text-[36px] font-bold text-black">
        Privacy Policy
      </h1>
      <p className="text-sm text-gray-500">Last Updated: December 2026</p>

      <p>
        At <strong>{SITE_CONFIG.domain}</strong>, the privacy of our visitors is
        our top priority. This Privacy Policy document outlines the types of
        information collected and how we protect your data.
      </p>

      <h2 className="font-heading text-2xl font-bold text-black pt-2">
        1. Zero CNIC &amp; Password Storage Policy
      </h2>
      <p>
        We do <strong>not</strong> collect, store, or process CNIC numbers,
        portal passwords, or bank details on our servers. Any format helper on
        our Status Check page runs locally in your browser and directs you to
        official government portals such as <code>bikes.punjab.gov.pk</code> and{" "}
        <code>honhaarscholarship.punjabhec.gov.pk</code>.
      </p>

      <h2 className="font-heading text-2xl font-bold text-black pt-2">
        2. Log Files &amp; Cookies
      </h2>
      <p>
        Like standard informational websites, we use essential cookies and
        standard analytics log files (browser type, ISP, date/time stamp,
        referring pages) to improve site speed and user experience.
      </p>

      <h2 className="font-heading text-2xl font-bold text-black pt-2">
        3. Google AdSense &amp; Third-Party Vendors
      </h2>
      <p>
        Google, as a third-party vendor, uses cookies (including the DoubleClick
        DART cookie) to serve ads to users based on their visit to{" "}
        {SITE_CONFIG.domain} and other sites on the Internet. Users may opt out
        of personalized advertising by visiting Google Ads Settings.
      </p>

      <h2 className="font-heading text-2xl font-bold text-black pt-2">
        4. Contact Information
      </h2>
      <p>
        If you have additional questions about our Privacy Policy, please
        contact us at <strong>{SITE_CONFIG.email}</strong> or via our{" "}
        <Link href="/contact-us" className="text-gov-primary underline">
          Contact Page
        </Link>
        .
      </p>
    </div>
  );
}
