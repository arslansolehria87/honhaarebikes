import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SITE_CONFIG } from "@/data/schemes";

export const metadata: Metadata = {
  title: "About Us - HonhaarBikeUpdate",
  description:
    "Learn about HonhaarBikeUpdate.com, created by a 6th-semester University of Sargodha student to help Pakistani students with accurate government scheme guides.",
  alternates: {
    canonical: "/about-us",
  },
};

export default function AboutUsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-8">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm text-gray-500"
      >
        <Link href="/" className="hover:text-gov-primary">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-gov-primary">About Us</span>
      </nav>

      <header className="space-y-2 border-b border-gov-border pb-6">
        <h1 className="font-heading text-[28px] md:text-[36px] font-bold text-black">
          About {SITE_CONFIG.domain}
        </h1>
        <p className="text-base md:text-lg text-gov-text">
          {SITE_CONFIG.tagline}
        </p>
      </header>

      <div className="space-y-5 text-base leading-[1.7] text-gov-text">
        <p>
          <strong>{SITE_CONFIG.domain}</strong> is an independent informational
          platform created by a 6th-semester student of{" "}
          <strong>University of Sargodha</strong> studying{" "}
          <strong>Mobile Application Development and E-Commerce</strong>.
        </p>
        <p>
          Every year, thousands of deserving students across Punjab and Pakistan
          miss out on life-changing opportunities like the{" "}
          <strong>Honhaar Merit Scholarship</strong> or the{" "}
          <strong>CM Punjab E-Bike Scheme</strong> simply because they do not
          have clear, accurate, step-by-step instructions in easy English and
          Urdu.
        </p>
        <p>
          Our mission is to bridge that gap by publishing honest, verified, and
          easy-to-follow guides — while protecting students from fake portals
          and online scams.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5 space-y-2">
            <GraduationCap className="h-7 w-7 text-gov-primary" />
            <h2 className="font-heading text-lg font-bold text-black">
              Student-First Mission
            </h2>
            <p className="text-sm text-gov-text">
              Written in simple English with Urdu explanations for students
              across Punjab.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <ShieldCheck className="h-7 w-7 text-gov-primary" />
            <h2 className="font-heading text-lg font-bold text-black">
              Zero Data Collection
            </h2>
            <p className="text-sm text-gov-text">
              We never ask for passwords or store CNIC numbers. All applications
              redirect to official .gov.pk portals.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 space-y-2">
            <Users className="h-7 w-7 text-gov-primary" />
            <h2 className="font-heading text-lg font-bold text-black">
              Sargodha Roots
            </h2>
            <p className="text-sm text-gov-text">
              Maintained by the Sargodha Student Team with verified updates from
              official notifications.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
