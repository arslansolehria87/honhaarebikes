import type { Metadata } from "next";
import { HonhaarPortalView } from "@/components/HonhaarPortalView";
import { HONHAAR_GUIDE } from "@/data/guides";

export const metadata: Metadata = {
  title: HONHAAR_GUIDE.metaTitle,
  description: HONHAAR_GUIDE.metaDescription,
  alternates: {
    canonical: "/honhaar-scholarship-2026/",
  },
};

export default function HonhaarScholarshipPage() {
  return <HonhaarPortalView />;
}
