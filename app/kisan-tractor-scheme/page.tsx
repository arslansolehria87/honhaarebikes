import type { Metadata } from "next";
import { ArticleTemplate } from "@/components/ArticleTemplate";
import { KISAN_TRACTOR_GUIDE } from "@/data/extra-guides";

export const metadata: Metadata = {
  title: KISAN_TRACTOR_GUIDE.metaTitle,
  description: KISAN_TRACTOR_GUIDE.metaDescription,
  alternates: { canonical: "/kisan-tractor-scheme/" },
};

export default function KisanTractorPage() {
  return <ArticleTemplate guide={KISAN_TRACTOR_GUIDE} />;
}
