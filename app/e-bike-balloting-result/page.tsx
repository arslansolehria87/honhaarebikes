import type { Metadata } from "next";
import { EBikeBallotingClient } from "@/components/EBikeBallotingClient";

export const metadata: Metadata = {
  title: "CM Punjab E-Bike Balloting Result 2026 Check by CNIC | In Waiting List - Honhaar Ebikes",
  description:
    "Check CM Punjab E-Bike Balloting Result 2026 by CNIC on bikes.punjab.gov.pk. View sample result preview, 'In Waiting List' meaning, and BOP verification steps.",
  alternates: { canonical: "/e-bike-balloting-result/" },
};

export default function EBikeBallotingResultPage() {
  return <EBikeBallotingClient />;
}
