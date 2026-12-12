import type { Metadata } from "next";
import { EBikeBallotingClient } from "@/components/EBikeBallotingClient";

export const metadata: Metadata = {
  title: "E-Bike Balloting Result 2026 Check by CNIC & Waiting List",
  description:
    "Check CM Punjab E-Bike Balloting Result 2026 by CNIC on bikes.punjab.gov.pk. See 'In Waiting List' promotion rules, BOP 9267 SMS, and Dec 15 delivery.",
  alternates: { canonical: "/e-bike-balloting-result/" },
};

export default function EBikeBallotingResultPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.honhaarebikes.com/" },
      { "@type": "ListItem", position: 2, name: "E-Bike Balloting Result 2026", item: "https://www.honhaarebikes.com/e-bike-balloting-result/" },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <EBikeBallotingClient />
    </>
  );
}
