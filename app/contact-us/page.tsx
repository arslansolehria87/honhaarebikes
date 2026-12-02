import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us - HonhaarBikeUpdate",
  description:
    "Contact HonhaarBikeUpdate.com Sargodha Student Team for questions about Honhaar Scholarship 2026, E-Bike Scheme Phase 3, and Punjab government scheme guides.",
  alternates: {
    canonical: "/contact-us",
  },
};

export default function ContactUsPage() {
  return <ContactClient />;
}
