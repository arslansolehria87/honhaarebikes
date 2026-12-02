import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { SCHEMES } from "@/data/schemes";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "All Government Schemes Pakistan 2026 - HonhaarBikeUpdate",
  description:
    "Complete list of Government of Punjab and Pakistan schemes: Honhaar Scholarship, E-Bike Phase 3, Apni Chhat Apna Ghar, PM Laptop, Kisan Tractor, BISP 8171.",
  alternates: {
    canonical: "/all-schemes",
  },
};

export default function AllSchemesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm text-gray-500"
      >
        <Link href="/" className="hover:text-gov-primary">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium text-gov-primary">All Schemes</span>
      </nav>

      <div className="space-y-2">
        <h1 className="font-heading text-[28px] md:text-[36px] font-bold text-black">
          All Punjab &amp; Pakistan Government Schemes 2026
        </h1>
        <p className="text-base text-gov-text max-w-3xl">
          Browse verified informational guides, eligibility criteria, and
          official application portals for all major government schemes.
        </p>
      </div>

      <AdSlot slotType="header" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SCHEMES.map((scheme) => (
          <Card
            key={scheme.id}
            id={scheme.id}
            className="flex flex-col overflow-hidden scroll-mt-28"
          >
            <div className="relative h-48 w-full bg-gov-surface">
              <Image
                src={scheme.image}
                alt={scheme.imageAlt}
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2 mb-1">
                <Badge variant={scheme.statusVariant}>{scheme.status}</Badge>
                <span className="text-xs text-gray-500">{scheme.category}</span>
              </div>
              <CardTitle className="text-xl">{scheme.title}</CardTitle>
              <p dir="rtl" className="font-urdu text-sm text-gov-primary">
                {scheme.urduTitle}
              </p>
            </CardHeader>
            <CardContent className="flex-1 space-y-2 text-sm text-gov-text">
              <p>{scheme.shortDescription}</p>
              <div className="rounded-md bg-gov-surface p-3 text-xs space-y-1">
                <p>
                  <strong>Support:</strong> {scheme.overview.financialSupport}
                </p>
                <p>
                  <strong>Portal:</strong> {scheme.overview.officialWebsite}
                </p>
              </div>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button asChild className="w-full">
                <Link href={scheme.slug}>
                  Full Guide <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
