import type { Metadata } from "next";
import { BlogListClient } from "@/components/BlogListClient";

export const metadata: Metadata = {
  title: "Blog & Latest Sarkari Updates 2026 - HonhaarBikeUpdate",
  description:
    "Original English & Urdu guides on Honhaar Scholarship 2026, E-Bike Phase 3, PM Laptop, Apni Chhat Apna Ghar, Rashan Card, Kisan Tractor, Himmat Card & Dhee Rani.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return <BlogListClient />;
}
