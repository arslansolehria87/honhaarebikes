import type { Metadata } from "next";
import { EBikePortalView } from "@/components/EBikePortalView";
import { EBIKE_GUIDE } from "@/data/guides";

export const metadata: Metadata = {
  title: EBIKE_GUIDE.metaTitle,
  description: EBIKE_GUIDE.metaDescription,
  alternates: {
    canonical: "/e-bike-scheme-phase-3/",
  },
};

export default function EBikeSchemePage() {
  return <EBikePortalView />;
}
