import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/schemes";

export const metadata: Metadata = {
  title: "Terms & Conditions - HonhaarBikeUpdate",
  description:
    "Terms and Conditions for using HonhaarBikeUpdate.com informational guides and resources.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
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
        <span className="font-medium text-gov-primary">Terms &amp; Conditions</span>
      </nav>

      <h1 className="font-heading text-[28px] md:text-[36px] font-bold text-black">
        Terms &amp; Conditions
      </h1>
      <p className="text-sm text-gray-500">Effective Date: December 2026</p>

      <p>
        By accessing and using <strong>{SITE_CONFIG.domain}</strong>, you agree
        to comply with these Terms and Conditions.
      </p>

      <h2 className="font-heading text-2xl font-bold text-black pt-2">
        1. Informational Use Only
      </h2>
      <p>
        Content on this website is intended purely as an educational and
        informational guide. We do not guarantee scholarship approval, bike
        allotment, or government loan selection.
      </p>

      <h2 className="font-heading text-2xl font-bold text-black pt-2">
        2. Intellectual Property
      </h2>
      <p>
        All original articles, guides, and custom graphics on{" "}
        {SITE_CONFIG.domain} are the property of our editorial team. You may
        share links with students, but republishing full articles without
        permission is prohibited.
      </p>

      <h2 className="font-heading text-2xl font-bold text-black pt-2">
        3. External Links
      </h2>
      <p>
        Our guides link to official government portals (such as{" "}
        <code>punjab.gov.pk</code>). We are not responsible for downtime or
        policy changes on external third-party or government websites.
      </p>
    </div>
  );
}
